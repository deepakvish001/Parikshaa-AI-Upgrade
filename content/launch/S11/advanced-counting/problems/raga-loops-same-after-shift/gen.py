import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
M = 10**9
if kind == "small":
    k = rng.randint(1, 4)
    n = rng.randint(1, {1: 9, 2: 9, 3: 7, 4: 6}[k])
elif kind == "pair":
    n, k = [(4, 4), (6, 4), (8, 2), (9, 3), (6, 3), (6, 2), (4, 6), (6, 6), (8, 4), (5, 5), (2, 7), (7, 3), (1, 9), (9, 1), (3, 6), (10, 2)][int(A[2]) % 16]
elif kind == "large":
    n, k = rng.randint(M // 2, M), rng.randint(M // 2, M)
elif kind == "rich":
    n = rng.choice([735134400, 698377680, 551350800, 892514700])
    k = rng.choice([735134400, 510510 * 1000, 2**29, 6**11])
else:
    n, k = int(A[2]), int(A[3])
print(n, k)
