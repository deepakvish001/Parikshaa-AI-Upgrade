import random
import sys

# Args: seed n m top kind(mix|cheap|dear|rich|chain|groups)

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, top, kind = A[1], A[2], A[3], A[4]
if kind == "rich":
    # no pipeline: every village pays, the total needs 64 bits
    print(n, 0)
    print(*arr(n, top - 100, top))
    sys.exit()
if kind == "chain":
    # one long chain of cheap pipelines, listed in order; wells are dear
    print(n, n - 1)
    print(*arr(n, top, top))
    for i in range(1, n):
        print(i, i + 1, i)
    sys.exit()
if kind == "groups":
    # many separate lines of five villages, so many borewells are needed
    pipes = [(i, i + 1) for i in range(1, n) if i % 5]
    rng.shuffle(pipes)
    print(n, len(pipes))
    print(*arr(n, top // 2, top))
    for u, v in pipes:
        print(u, v, rng.randint(1, top // 10))
    sys.exit()
low = top // 2 if kind == "dear" else 1
print(n, m)
print(*arr(n, low, top))
for _ in range(m):
    u = rng.randint(1, n)
    v = rng.randint(1, n - 1)
    if v >= u:
        v += 1
    print(u, v, rng.randint(1, top if kind != "cheap" else max(1, top // 10)))
