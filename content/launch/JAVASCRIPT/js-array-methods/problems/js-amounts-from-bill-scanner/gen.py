import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A


def word():
    number = "".join(rng.choice("0123456789") for _ in range(rng.randint(1, 4)))
    tail = "".join(rng.choice("abrsx") for _ in range(rng.randint(1, 3)))
    if kind == "numbers":
        return number
    if kind == "none":
        return tail + rng.choice(["", number])
    if kind == "zeros":
        return rng.choice(["0", "00", "0rs", "0x9", "rs0", "10"])
    return rng.choice([number, number + tail, tail, tail + number, "0", number + tail + number])


if kind == "long":
    words = [str(rng.randint(100000000, 999999999)) + rng.choice(["", "rs", "abc"]) for _ in range(n)]
else:
    words = [word() for _ in range(n)]
print(n)
if n:
    print(*words)
