import random
import sys

# Args: seed, then either the random shape (L, m, c, top price) or a mode name:
#   forced: pieces are tiny and snips are dear, so the answer is deeply negative
#   rate: the piece with the best price per foot does not divide the string well
#   free: snips cost nothing
#   middle: the fee makes a middle number of pieces best
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "forced":
        m = rng.randint(1, 3)
        print(3000, m, 100000)
        print(*[rng.randint(1, 20) for _ in range(m)])
    elif mode == "rate":
        print(3000, 1600, rng.randint(1, 9))
        price = [k * 30 for k in range(1, 1601)]
        price[1500 - 1] = 1500 * 30 + 900
        price[1600 - 1] = 1600 * 30 + 1100
        print(*price)
    elif mode == "free":
        print(3000, 700, 0)
        print(*[rng.randint(1, 100) * k // 2 + 1 for k in range(1, 701)])
    elif mode == "middle":
        print(3000, 3000, rng.randint(1500, 2500))
        print(*[int((k * 10**6) ** 0.5) + rng.randint(0, 9) for k in range(1, 3001)])
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

L, m, c, top = A[1], A[2], A[3], A[4]
print(L, m, c)
print(*[rng.randint(1, top) * (k if L <= 20 else 1) for k in range(1, m + 1)])
