import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
top = 10**18


def one():
    if kind == "tiny":
        return rng.randint(1, 40)
    if kind == "small":
        return rng.randint(1, 3000)
    if kind == "threes":
        return (rng.choice([3, 7, 11, 15, 23, 27, 31]) << rng.randint(0, 6)) + rng.randint(0, 1)
    if kind == "pow":
        return max(1, (1 << rng.randint(1, 11)) + rng.randint(-2, 2))
    if kind == "large":
        return rng.randint(1, top)
    if kind == "ones":
        return (1 << rng.randint(40, 59)) - 1
    if kind == "alternate":
        return int("10" * rng.randint(25, 29) + "1", 2)
    if kind == "pairs":
        return int("1" + "011" * rng.randint(14, 19), 2)
    return top - rng.randint(0, 1000)


print(t)
print(*[one() for _ in range(t)])
