import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "range":
    ns = list(range(A[2], A[3] + 1))
elif kind == "small":
    ns = [rng.randint(2, A[2]) for _ in range(rng.randint(1, 10))]
elif kind == "shaped":
    ns = rng.sample([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 2, 3, 5, 7, 11, 13, 17], A[2])
elif kind == "large":
    ns = [rng.randint(10**8, 10**9) for _ in range(10)]
elif kind == "rich":
    ns = rng.sample([735134400, 698377680, 551350800, 892371480, 223092870, 446185740, 669278610, 1000000000, 387420489, 536870912, 999999999, 901800900], 10)
elif kind == "prime":
    ns = rng.sample([999999937, 999999929, 999999893, 999999883, 999999797, 999999761, 999999757, 999999751, 999999739, 999999733, 1000000000], 10)
elif kind == "ends":
    ns = [2, 10**9, 3, 999999999, 4, 999999998, 5, 999999997, 6, 999999996]
elif kind == "top":
    ns = [10**9]
else:  # square: prime squares and twice a large prime
    ns = [31607 * 31607, 31601 * 31601, 2 * 499999993, 3 * 333333331, 6 * 166666643, 29989 * 29983, 2**29, 3**18, 10**9, 999999999]
print(len(ns))
for v in ns:
    print(v)
