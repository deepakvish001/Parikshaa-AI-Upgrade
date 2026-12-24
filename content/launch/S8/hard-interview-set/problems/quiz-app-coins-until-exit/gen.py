import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
coin = arr(n, 9 * 10**5, 10**6) if mode in ("big", "ring", "chain") else arr(n, 0, 20)
links = []
if mode == "chain":
    links = [(i, i + 1) for i in range(1, n)]
    links += [(i + 1, i) for i in range(1, n, 2)]
    finish = [n]
elif mode == "ring":
    links = [(i, i % n + 1) for i in range(1, n + 1)]
    links += [(rng.randint(1, n), rng.randint(1, n)) for _ in range(min(n, 19000))]
    finish = [rng.randint(1, n)]
else:
    m = rng.randint(n // 2, min(2 * n, 40000))
    for _ in range(m):
        links.append((rng.randint(1, n), rng.randint(1, n)))
    for i in range(2, n + 1):
        if rng.random() < 0.6 and len(links) < 40000:
            links.append((rng.randint(max(1, i - 3), i - 1), i))
    finish = rng.sample(range(1, n + 1), rng.randint(1, max(1, n // 4)))
rng.shuffle(links)
print(n, len(links), len(finish))
print(*coin)
print(*finish)
for p in links:
    print(*p)
