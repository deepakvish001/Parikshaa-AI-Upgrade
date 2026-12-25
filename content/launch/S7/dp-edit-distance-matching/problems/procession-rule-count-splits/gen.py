import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind size. Extra kinds aimed at near-miss solutions: allstars, zero, forced, exact, pairs.
kind, size = A[1], A[2]

if kind in ("allstars", "zero", "forced", "exact", "pairs"):
    s = "".join(rng.choice("ab") for _ in range(size))
    if kind == "allstars":
        p = "*" * size
    elif kind == "zero":
        p = "*" * (size - 1) + "z"
    elif kind == "forced":
        p = "?*" * (size // 2)
        s = s[: size // 2]
    elif kind == "exact":
        p = "".join(c if rng.random() < 0.7 else "?" for c in s)
    else:
        p = "*ab*" * (size // 4)
    print(p)
    print(s)
    sys.exit()

if kind == "stars":
    print("*" * 8 + "a")
    print("a" * size)
elif kind == "small":
    print("".join(rng.choice("ab?**") for _ in range(rng.randint(1, size))))
    print("".join(rng.choice("ab") for _ in range(rng.randint(1, size + 2))))
elif kind == "many":
    print("*a" * 100 + "*")
    print("a" * size)
else:
    print("".join(rng.choice("ab?*****") for _ in range(size // 3)))
    print("".join(rng.choice("aaab") for _ in range(size)))
