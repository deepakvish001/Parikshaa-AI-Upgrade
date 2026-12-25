import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
low = "abcdefghijklmnopqrstuvwxyz"
up = low.upper()
dig = "0123456789"
def pick(chars, lo, hi):
    return "".join(rng.choice(chars) for _ in range(rng.randint(lo, hi)))
def field():
    t = rng.randint(1, 9)
    if t == 1:
        return ""
    if t == 2:
        return pick(dig, 6, 6)
    if t == 3:
        return pick(["-", "", "--", "+"], 1, 1) + pick(dig, 1, 7)
    if t == 4:
        return pick(up, 1, 5)
    if t == 5:
        return pick(low + up, 1, 6)
    if t == 6:
        return pick(up + dig, 2, 4)
    if t == 7:
        return pick(dig, 1, 3) + "_" + pick(dig, 3, 3)
    if t == 8:
        return pick(["-", "-.", "+", ".", "A-1", "0"], 1, 1)
    return pick(low + up + dig + "-._+", 1, 5)
if kind == "semi":
    print(";" * size)
elif kind == "ones":
    print("7;" * (size // 2 - 1) + "7")
elif kind == "shorts":
    print("-9;" * (size // 3) + "AB")
elif kind == "big":
    print(("-999999999999;999999999999999;" * (size // 30 + 1))[:size // 30 * 30] + "1")
elif kind == "oneword":
    print("A" * size)
elif kind == "mixed":
    out, total = [], 0
    while total < size:
        f = field()
        out.append(f)
        total += len(f) + 1
    print(";".join(out)[:size].rstrip("-") or "a")
else:
    print(";".join(field() for _ in range(size)) or ";")
