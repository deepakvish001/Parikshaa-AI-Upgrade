import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
up = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def digits(k):
    return "".join(rng.choice("0123456789") for _ in range(k))


def word(k):
    return "".join(rng.choice(up) for _ in range(k))


print(n)
for _ in range(n):
    s = digits(5) + " " + word(1) + digits(rng.randint(1, 2)) + "-" + digits(rng.randint(1, 2)) + " " + word(rng.randint(2, 4)) + ">" + word(rng.randint(2, 4))
    bad = rng.randint(0, 9) if kind == "mix" else 9
    if kind == "around":
        s = rng.choice([s + " X", "PNR " + s, s + "1", "1" + s, s + ">AB"])[:40]
    elif kind == "station":
        a, b = s.rsplit(" ", 1)
        s = a + " " + word(rng.choice([1, 2, 4, 5])) + ">" + word(rng.choice([1, 2, 4, 5]))
    elif kind == "zero":
        s = "00000 A0-0" + str(rng.randint(0, 9)) + " AB>CD"
    elif bad < 4:
        i = rng.randrange(len(s))
        s = s[:i] + rng.choice(["", "a", "7", "Q", "-", ">"]) + s[i + 1:]
    print(s.strip() or "x")
