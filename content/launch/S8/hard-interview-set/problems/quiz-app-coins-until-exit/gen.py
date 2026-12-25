import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
# Args: seed n mode. Modes: small, big, ring, chain, zero (no screen holds coins), trap (a rich
# loop with no Finish beside a poor path to one), island (rich screens with a Finish that
# screen 1 cannot reach), loops (a line of three-screen loops, Finish on the middle of the
# last one), ladder (many ways forward, two screens at a time)
if mode in ("zero", "trap", "island", "loops", "ladder"):
    coin = arr(n, 9 * 10**5, 10**6)
    links = []
    half = n // 2
    if mode == "zero":
        coin = [0] * n
        links = [(i, i + 1) for i in range(1, n)]
        finish = [n]
    elif mode in ("trap", "island"):
        coin[:half] = arr(half, 0, 5)
        links = [(i, i + 1) for i in range(1, half)]
        links += [(i, i + 1) for i in range(half + 1, n)] + [(n, half + 1)]
        finish = [half]
        if mode == "trap":
            links.append((1, half + 1))
        else:
            links.append((half + 1, 1))
            finish.append(n)
    elif mode == "loops":
        for i in range(1, n - 1, 3):
            links += [(i, i + 1), (i + 1, i + 2), (i + 2, i)]
            if i + 5 <= n:
                links.append((i + 2, i + 3))
        finish = [n // 3 * 3 - 1]
    else:
        for i in range(1, n):
            links += [(i, j) for j in (i + 1, i + 2) if j <= n]
        finish = [n]
    rng.shuffle(links)
    print(n, len(links), len(finish))
    print(*coin)
    print(*finish)
    for p in links:
        print(*p)
    sys.exit()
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
