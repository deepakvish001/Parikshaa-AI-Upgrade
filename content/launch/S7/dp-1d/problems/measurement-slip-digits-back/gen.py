import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed blocks n lo hi v | seed zeros n lo hi  (or: seed n lo hi digits)
if isinstance(A[1], str):
    mode = A[1]
    n, lo, hi = A[2], A[3], A[4]
    print(lo, hi)
    if mode == "blocks":  # the same number v written again and again
        v = str(A[5])
        print((v * (n // len(v) + 1))[: n - n % len(v)])
    else:  # zeros: every piece is a 1 followed by up to nine zeros
        s = ""
        while len(s) < n:
            s += "1" + "0" * rng.randint(0, 9)
        print(s[:n])
    sys.exit(0)

n, lo, hi, digits = A[1], A[2], A[3], A[4]
print(lo, hi)
print("".join(str(rng.choice(digits and list(map(int, str(digits))) or [0])) for _ in range(n)))
