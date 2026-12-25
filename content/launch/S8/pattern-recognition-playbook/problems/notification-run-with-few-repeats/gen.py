import random
import sys

# Args: seed n k apps [kind]. kind blocks: long runs of one app between fresh apps;
# few: only a few apps with a large k; hidden: a long stretch of fresh apps in the
# middle of a busy list; cycle: apps take turns, numbers up to a billion.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, apps = A[1], A[2], A[3]
kind = A[4] if len(A) > 4 else ""
print(n, k)
if kind == "blocks":
    out, fresh = [], 10**6
    while len(out) < n:
        out += [rng.randint(1, apps)] * rng.randint(k // 2 + 1, 2 * k + 2)
        for _ in range(rng.randint(1, 3 * k + 3)):
            fresh += 1
            out.append(fresh)
    print(*out[:n])
elif kind == "hidden":
    out = arr(n, 1, apps)
    out[n // 3:n // 3 + n // 4] = range(10**8, 10**8 + n // 4)
    print(*out)
elif kind == "cycle":
    ids = rng.sample(range(1, 10**9), apps)
    print(*[ids[i % apps] for i in range(n)])
else:
    print(*arr(n, 1, apps))
