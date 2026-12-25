import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed mode top. mode 1: small range up to top. mode 2: wide range. mode 3: 1..1e18.
# mode 4: k = 0 (zeros and equal digits). mode 5: many rises. mode 6: short range ending at
# 1e18 with a winner at a. mode 7: a and b on powers of ten, k = 1. mode 8: k = 18, none.
mode = A[1]
if mode >= 4:
    a, b = 1, 10**18
    if mode == 4:
        k = 0
    elif mode == 5:
        k = rng.randint(11, 13)
    elif mode == 6:
        a = 123456789 * 10**9 + rng.randint(0, 10**6)
        while sum(y > x for x, y in zip(str(a), str(a)[1:])) != 9:
            a += 1
        b, k = a + rng.randint(0, 3), 9
    elif mode == 7:
        a, b, k = 10 ** rng.randint(1, 5), 10 ** rng.randint(12, 17), 1
    else:
        k = 18
    print(a, b, k)
    sys.exit()
if mode == 1:
    top = A[2]
    a = rng.randint(1, top)
    b = rng.randint(a, top)
    k = rng.randint(0, len(str(top)) - 1)
else:
    a = rng.randint(1, 10**9)
    b = rng.randint(10**17, 10**18)
    k = rng.randint(2, 8)
    if mode == 3:
        a, b = 1, 10**18
print(a, b, k)
