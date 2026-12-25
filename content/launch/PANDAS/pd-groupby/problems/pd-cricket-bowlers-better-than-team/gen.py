import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
teams = ["Kites", "Lions", "Royals", "Tigers"]
names = ["Aman", "Bela", "Chirag", "Divya", "Farhan", "Gita", "Harsh", "Isha"]
print(t)
left = 12000
for c in range(t):
    n = rng.randint(1, size)
    if kind == "full":
        n = size
    n = max(1, min(n, left - (t - c - 1)))
    left -= n
    use = teams[: rng.randint(1, 3)]
    B = rng.randint(1, max(1, n * 12 // (len(use) * len(names))))
    if kind == "short":
        B = 7
    k = rng.randint(1, 3)
    print(n, B, k)
    for i in range(n):
        if kind == "ties":
            balls = rng.choice([6, 12])
            runs = balls // 6 * rng.choice([4, 6, 6, 8])
        elif kind == "short":
            balls = rng.choice([1, 1, 2, 24])
            runs = rng.randint(0, balls * 3)
        else:
            balls = rng.randint(1, 24)
            runs = rng.randint(0, min(100, balls * 3))
        print(rng.randint(1, 4), rng.choice(use), rng.choice(names[:5] if size < 100 else names), balls, runs)
