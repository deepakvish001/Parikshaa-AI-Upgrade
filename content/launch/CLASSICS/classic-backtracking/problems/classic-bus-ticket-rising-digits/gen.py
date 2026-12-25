import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t = A[1], A[2]


def one():
    if kind == "small":
        return rng.randint(1, 5000)
    if kind == "tiny":
        return rng.randint(1, 120)
    if kind == "equal":
        return int("".join(sorted(rng.choice("1223") for _ in range(rng.randint(2, 4)))) + rng.choice(["", "0", "1"]))
    if kind == "big":
        return rng.randint(1, 10**18)
    if kind == "zeros":
        return max(1, 10 ** rng.randint(1, 18) - rng.choice([0, 1, -1]))
    if kind == "cascade":
        d = rng.choice("23456789")
        k = rng.randint(10, 16)
        return int(d * k + str(rng.randint(0, int(d) - 1)) + "0")
    if kind == "rising":
        return int("".join(sorted(rng.choice("123456789") for _ in range(18))))
    return 10**18 - rng.randint(0, 1000)


print(t)
for _ in range(t):
    print(min(one(), 10**18))
