import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    r = rng.randint(1, 100)
    k = kind if kind != "mix" else rng.choice(["good", "letter", "length", "zero", "good"])
    if k == "one":
        print("9" + "".join(rng.choice("0123456789") for _ in range(5)))
        continue
    d = [rng.choice("123456789")] + [rng.choice("0123456789") for _ in range(5)]
    if k == "letter":
        d[rng.randint(0 if r < 20 else 1, 5)] = rng.choice("aeox")
    elif k == "length":
        d = (d * 2)[:rng.choice([1, 5, 7, 10])]
    elif k == "zero":
        d[0] = "0"
    elif k == "big":
        d = ["9"] * 6 if r < 50 else ["1"] + ["0"] * 5
    print("".join(d))
