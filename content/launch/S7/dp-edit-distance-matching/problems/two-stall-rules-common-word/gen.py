import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind size. Extra kinds aimed at near-miss solutions: clash, allstars, marks, cross, lengths, order.
kind, size = A[1], A[2]

if kind in ("clash", "allstars", "marks", "cross", "lengths", "order"):
    if kind == "clash":
        p = "*" + "?*" * ((size - 3) // 2) + "a"
        q = "*" + "?*" * ((size - 3) // 2) + "b"
    elif kind == "allstars":
        p = q = "*" * size
    elif kind == "marks":
        p, q = "?" * size, "*" * size
    elif kind == "cross":
        p = "*" + "".join(rng.choice("abc") for _ in range(size // 2)) + "*"
        q = "*" + "".join(rng.choice("abc") for _ in range(size // 2)) + "*"
    elif kind == "lengths":
        p, q = "?" * size, "?" * (size - 1)
    else:
        p = "*c*" + "?" * (size - 3)
        q = "?" * (size // 2) + "*b*"
    print(p)
    print(q)
    sys.exit()

if kind == "small":
    for _ in range(2):
        print("".join(rng.choice("abc??**") for _ in range(rng.randint(1, size))))
elif kind == "letters":
    print("*" + "".join(rng.choice("abc") for _ in range(size - 2)) + "*")
    print("".join(rng.choice("abc??") if i % 9 else "*" for i in range(size)))
else:
    for _ in range(2):
        print("".join(rng.choice("abcd????*") for _ in range(size - 1)) + "*")
