import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def digits(n, style="random"):
    if style == "nines":
        return "9" * n
    if style == "power":
        return "1" + "0" * (n - 1)
    if style == "sparse":
        row = ["0"] * n
        for _ in range(20):
            row[rng.randrange(n)] = str(rng.randint(1, 9))
        row[0] = str(rng.randint(1, 9))
        return "".join(row)
    pool = "0123456789" if style == "random" else "0009"
    return str(rng.randint(1, 9)) + "".join(rng.choices(pool, k=n - 1))


if kind == "small":
    for _ in range(2):
        if rng.random() < 0.05:
            print(0)
        else:
            print(digits(rng.randint(1, 40), rng.choice(["random", "random", "random", "nines", "power", "few"])))
elif kind == "middle":
    print(digits(rng.randint(100, 3000), rng.choice(["random", "nines", "few"])))
    print(digits(rng.randint(100, 3000)))
elif kind == "large":
    print(digits(rng.randint(100000, 250000)))
    print(digits(rng.randint(100000, 250000), rng.choice(["random", "few", "sparse"])))
else:
    print(digits(A[2], A[4]))
    if A[3] == 0:
        print(0)
    else:
        print(digits(A[3], A[4]))
