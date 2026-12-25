import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
full = 2**32 - 1


def one():
    if kind == "random":
        return rng.randint(0, full)
    if kind == "small":
        return rng.randint(0, 63)
    if kind == "dense":
        x = full
        for _ in range(rng.randint(0, 4)):
            x &= full ^ (1 << rng.randrange(32))
        return x
    if kind == "sparse":
        x = 0
        for _ in range(rng.randint(0, 5)):
            x |= 1 << rng.randrange(32)
        return x
    if kind == "blocks":
        bits = ""
        while len(bits) < 32:
            bits += "1" * rng.randint(1, 9) + "0" * rng.choice([1, 1, 2, 3])
        return int(bits[:32], 2)
    return (1 << rng.randint(1, 32)) - 1


print(t)
print(*[one() for _ in range(t)])
