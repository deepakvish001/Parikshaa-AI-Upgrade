import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def num():
    return rng.choice([rng.randint(0, 9), rng.randint(10, 5000), rng.randint(1000, 100000)])
def cell(mode):
    v = num()
    if mode == "int":
        return str(v)
    if mode == "junk":
        return rng.choice(["lost", "na", "Rs", "12x", "4.5", "450Rs", "Rs-5", "-7", ",", "RsRs5", "1e3", "rs20", "x1"])
    if mode == "rs":
        return "Rs" + str(v)
    if mode == "comma":
        return format(rng.randint(1000, 9999999), ",")
    return "Rs" + format(rng.randint(1000, 9999999), ",")
M = ["int", "junk", "rs", "comma", "both"]
def case(n, modes):
    print(n)
    print(*[cell(rng.choice(modes)) for _ in range(n)])
if kind == "small":
    t = rng.randint(3, 8)
    print(t)
    for _ in range(t):
        case(rng.randint(1, 6), rng.choice([M, M, ["junk"], ["rs", "int"]]))
elif kind == "large":
    print(200)
    for _ in range(200):
        case(100, M)
elif kind == "junk":
    print(300)
    for _ in range(300):
        case(60, ["junk", "junk", "int"])
else:
    print(1)
    print(20000)
    print(*[rng.choice(["Rs10,000,000", "10000000", "Rs10000000", "10,000,000"]) for _ in range(20000)])
