import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, count, n, limit, window, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, now, hot = [], 0, 0
while len(out) < count:
    now += rng.choice([0, 0, 0, 1]) if kind != "slow" else rng.randint(0, max(1, 2 * window // limit))
    now = min(now, 10**6)
    if rng.random() < 0.05:
        hot = rng.randrange(n)
    if rng.random() < (0.2 if kind == "talk" else 0.08):
        k = n if rng.random() < 0.3 else rng.randint(2, n)
        out.append(f"sync {now} " + " ".join(map(str, sorted(rng.sample(range(n), k)))))
    else:
        who = hot if rng.random() < 0.6 else rng.randrange(n)
        out.append(f"pay {now} {who}")
print(count + 1)
print(n, limit, window)
print("\n".join(out))
