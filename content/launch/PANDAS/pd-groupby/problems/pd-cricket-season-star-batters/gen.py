import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
teams = ["Kites", "Lions", "Royals", "Tigers"]
names = ["Aman", "Bela", "Chirag", "Divya", "Farhan", "Gita", "Harsh", "Isha", "Jai", "Kiran"]
print(t)
left = 12000
for c in range(t):
    n = rng.randint(1, size)
    if kind == "full":
        n = size
    n = max(1, min(n, left - (t - c - 1)))
    left -= n
    seasons = 1 if kind == "oneseason" else 3
    top = 1 if kind == "ties" else 200
    squads = len(teams) * seasons
    T = rng.randint(1, max(1, int(n * top / 2 / squads * 1.6)))
    if kind == "full":
        T = max(1, int(n * top / 2 / squads))
    k = rng.randint(1, 3)
    print(n, T, k)
    for i in range(n):
        people = names[: 6] if kind != "full" else names
        print(rng.randint(2023, 2022 + seasons), rng.choice(teams), rng.choice(people), rng.randint(0, top))
