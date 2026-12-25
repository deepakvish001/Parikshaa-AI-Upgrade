import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
words = ["a", "ab", "abc", "b", "ba", "art", "arts", "z"]
for i in range(n):
    value = rng.randint(1, 9)
    if kind == "mixed":
        name = ".".join(rng.choice(words) for _ in range(rng.randint(1, 3)))
    elif kind == "same":
        name = rng.choice(["a.b.c", "a.b", "a"])
    elif kind == "flat":
        name = rng.choice(words)
    elif kind == "deep":
        name = ".".join(rng.choice("ab") for _ in range(rng.randint(3, 6)))
    elif kind == "big":
        value = rng.randint(9 * 10**6, 10**7)
        name = "lib." + rng.choice("abcdefgh") + "." + "".join(rng.choice("abcdefgh") for _ in range(3))
    elif kind == "wide":
        value = rng.randint(1, 10**7)
        name = ".".join("".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(2)) for _ in range(5))
    else:
        value = 10**7
        name = ".".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(10))
    print(value, name)
