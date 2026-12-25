import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    print(rng.randint(1, 60))
elif kind == "small":
    print(rng.randint(100, 3000))
elif kind == "zeros":
    print(rng.choice("123") + "0" * rng.randint(1, 3))
elif kind == "nines":
    print("9" * rng.randint(1, 3))
elif kind == "same":
    print(rng.choice("123") * rng.randint(2, 3))
else:
    w = A[2]
    if kind == "allnine":
        print("9" * w)
    elif kind == "power":
        print("1" + "0" * (w - 1))
    elif kind == "five":
        print("5" * w)
    else:
        print(rng.choice("123456789") + "".join(rng.choice("0123456789") for _ in range(w - 1)))
