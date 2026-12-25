import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, digits, kind = A[1], A[2], A[3], A[4]
if kind == "binary":
    size = [2] * n
elif kind == "big":
    size = [top - rng.randrange(3) for _ in range(n)]
else:
    size = arr(n, 2, top)
if kind in ("full", "binary"):
    now = [s - 1 for s in size]
elif kind == "zero":
    now = [0] * n
else:
    now = [rng.randrange(s) for s in size]
if kind == "nines":
    k = "9" * digits
elif kind == "nothing":
    k = "0"
elif kind == "round":
    import sys
    sys.set_int_max_str_digits(0)
    total = 1
    for s in size:
        total *= s
    k = str(total)[:19000]
else:
    k = str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(digits - 1))
print(n)
print(*size)
print(*now)
print(k)
