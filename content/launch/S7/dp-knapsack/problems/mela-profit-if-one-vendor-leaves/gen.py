import random
import sys

# Args: seed, then either the random shape (n, W, max width) or a mode name:
#   roomy: all stalls fit together, so each answer is the total less one fee
#   wide: only two or three stalls fit at a time
#   stars: the first, middle and last vendors are far richer than the rest
#   metres: fee is proportional to width, so the road must be filled as far as it can go
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "roomy":
        print(1000, 5000)
        for _ in range(1000):
            print(rng.randint(1, 5), rng.randint(1, 10**6))
    elif mode == "wide":
        print(1000, 5000)
        for _ in range(1000):
            print(rng.randint(1600, 3000), rng.randint(1, 10**6))
    elif mode == "stars":
        print(1000, 5000)
        for i in range(1000):
            if i in (0, 1, 499, 998, 999):
                print(rng.randint(500, 900), 10**6 - rng.randint(0, 9))
            else:
                print(rng.randint(50, 200), rng.randint(1, 1000))
    elif mode == "metres":
        print(60, 4999)
        for _ in range(60):
            w = 2 * rng.randint(50, 600)
            print(w, 800 * w)
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

n, W, mw = A[1], A[2], A[3]
print(n, W)
for _ in range(n):
    print(rng.randint(1, mw), rng.randint(1, 10**6 if n > 20 else 30))
