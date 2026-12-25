import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
def blank(length):
    out, screen = [], []
    while len(out) < length:
        left = length - len(out)
        if screen and (len(screen) >= left or rng.random() < 0.5):
            out.append(screen.pop())
        else:
            low = 1 if not out else 0
            d = str(rng.randint(low, 9))
            while screen and screen[-1] == d:
                d = str(rng.randint(low, 9))
            out.append(d)
            screen.append(d)
    return "".join(out)
if kind == "small":
    s = str(rng.randint(1, 10 ** rng.randint(1, size)))
elif kind == "near":
    half = max(1, size // 2)
    s = str(max(1, int(blank(2 * half)) + rng.choice([-1, 0, 0, 1, 11, -11])))
elif kind == "nines":
    s = "9" * size
elif kind == "power":
    s = "1" + "0" * (size - 1)
elif kind == "random":
    s = str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(size - 1))
elif kind == "blank":
    s = blank(size)
elif kind == "cycle":
    s = ("12" * size)[:size]
elif kind == "mirror":
    half = "".join(str(rng.randint(1, 9)) for _ in range(size // 2))
    s = half + half[::-1]
elif kind == "low":
    s = "1" + "".join(rng.choice("01") for _ in range(size - 1))
else:
    s = "9" * (size // 2) + "0" * (size - size // 2)
print(s)
