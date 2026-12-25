import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def digits(k):
    return "".join(rng.choice("0123456789") for _ in range(k))
def good():
    k = rng.randint(17, 25) if kind == "big" else rng.randint(1, 4)
    s = ("-" if rng.random() < (0.8 if kind == "neg" else 0.25) else "") + digits(k)
    r = rng.random()
    if r < 0.35:
        s += "." + digits(1)
    elif r < 0.7:
        s += "." + digits(2)
    if rng.random() < 0.2:
        s = "_" * rng.randint(1, 3) + s + "_" * rng.randint(0, 3)
    return s
bad = ["_", "___", "1e3", "0x1A", "Infinity", "-Infinity", "NaN", "12abc", "1,000", "1.234", "5.", ".5", "+5", "-", "--5", "1_2", "-_3", "1.2.3", "0b11", "abc", "7-", "12..5"]
print(n)
for _ in range(n):
    p = {"trap": 0.8, "clean": 0.0, "junk": 1.0}.get(kind, 0.3)
    print(rng.choice(bad) if rng.random() < p else good())
