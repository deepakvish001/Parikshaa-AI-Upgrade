import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
names = ["Aman", "Bela", "Chirag", "Divya", "Farhan", "Gita", "Harsh", "Isha", "Jai", "Kiran"]
print(t)
left = 12000
for c in range(t):
    n = rng.randint(1, size)
    if kind == "full":
        n = size
    n = max(1, min(n, left - (t - c - 1)))
    left -= n
    print(n)
    numbers = rng.sample(range(1, 100001), n)
    people = names[: 1 if kind == "one" else 3 if kind in ("sameday", "holes") else len(names)]
    for i in range(n):
        if kind == "sameday":
            day = f"{rng.randint(4, 5):02d}-04-2025"
        else:
            day = f"{rng.randint(1, 28):02d}-{rng.randint(1, 12):02d}-{rng.randint(2023, 2026)}"
        miss = 60 if kind == "holes" else 100 if kind == "allna" else 15
        runs = "NA" if rng.randint(1, 100) <= miss else str(rng.randint(0, 200))
        print(rng.choice(people), day, numbers[i], runs)
