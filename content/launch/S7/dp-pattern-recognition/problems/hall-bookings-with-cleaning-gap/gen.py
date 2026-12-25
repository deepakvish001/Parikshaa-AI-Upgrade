# Args: seed, sizes..., [mode]. Modes for anti tests: touch, clash, long, rich, sameend
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 5:
    n, gap, mode = A[1], A[4], A[5]
    shows = []
    if mode == "touch":
        # every show starts exactly when the cleaning after the one before ends
        at = 0
        for _ in range(n):
            end = at + rng.randint(1, 20)
            shows.append((at, end, rng.randint(1, 10**6)))
            at = end + gap
    elif mode == "clash":
        for _ in range(n):
            shows.append((rng.randint(0, 400), rng.randint(600, 1000), rng.randint(1, 10**9)))
    elif mode == "long":
        # short cheap shows finish first, long ones that cross them pay far more
        for i in range(n):
            at = (i // 3) * 90
            if i % 3 == 0:
                shows.append((at, at + 10, 5))
            else:
                shows.append((at + 5 * (i % 3), at + 80, rng.randint(1000, 2000)))
    elif mode == "rich":
        for i in range(n):
            shows.append((2 * i, 2 * i + 1, 10**9))
    else:
        for _ in range(n):
            end = 1000 * rng.randint(1, 900)
            shows.append((end - rng.randint(1, 1000), end, rng.randint(1, 10**9)))
    rng.shuffle(shows)
    print(n, gap)
    for show in shows:
        print(*show)
    sys.exit()

n, span, length, gap = A[1], A[2], A[3], A[4]
print(n, gap)
for _ in range(n):
    s = rng.randint(0, span)
    print(s, s + rng.randint(1, length), rng.randint(1, 10**9 if n > 100 else 30))
