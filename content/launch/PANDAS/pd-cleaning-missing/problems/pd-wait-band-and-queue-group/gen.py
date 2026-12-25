import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def case(n, k, a, b, ws):
    print(n, a, b, k)
    print(*ws)
if kind == "small":
    t = rng.randint(3, 7)
    print(t)
    for _ in range(t):
        k = rng.randint(1, 4)
        n = k * rng.randint(1, 4)
        a = rng.randint(1, 6)
        b = rng.randint(a + 1, 10)
        case(n, k, a, b, [rng.randint(0, 10) for _ in range(n)])
elif kind == "large":
    print(200)
    for _ in range(200):
        case(100, rng.choice([2, 4, 5, 10]), 100, 600, [rng.randint(0, 1000) for _ in range(100)])
elif kind == "ties":
    print(300)
    for _ in range(300):
        case(60, rng.choice([2, 3, 4, 5, 6, 10]), 7, 9, [rng.choice([7, 7, 7, 8, 9, 0]) for _ in range(60)])
else:
    print(1)
    case(20000, 10, 1, 1000, [rng.choice([0, 1, 999, 1000, rng.randint(0, 1000)]) for _ in range(20000)])
