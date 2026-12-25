# Args: seed n cap top | seed mode. Modes: space (litres bind, weights tiny), repeat (one tiny very good
# piece), halves (best-ratio piece blocks two half pieces), opposite (heavy pieces are small in volume).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    gear = []
    if A[1] == "space":
        gear = [(rng.randint(1, 3), rng.randint(10, 60), rng.randint(1, 10**6)) for _ in range(100)]
    elif A[1] == "repeat":
        gear = [(rng.randint(20, 60), rng.randint(20, 60), rng.randint(1, 1000)) for _ in range(99)]
        gear.insert(rng.randrange(100), (1, 1, 100000))
    elif A[1] == "halves":
        gear = [(51, 51, 600000), (50, 50, 500000), (50, 50, 500000)]
        gear += [(rng.randint(60, 100), rng.randint(60, 100), rng.randint(1, 1000)) for _ in range(20)]
        rng.shuffle(gear)
    else:
        for _ in range(100):
            k = rng.randint(1, 30)
            gear.append((k, 31 - k, rng.randint(900, 1100)))
    print(len(gear), 100, 100)
    for g in gear:
        print(*g)
    sys.exit()

n, cap, top = A[1], A[2], A[3]
W = cap if n > 50 else rng.randint(max(1, cap // 2), cap)
V = cap if n > 50 else rng.randint(max(1, cap // 2), cap)
print(n, W, V)
for _ in range(n):
    print(rng.randint(1, top), rng.randint(1, top), rng.randint(1, 100 if n < 50 else 10**6))
