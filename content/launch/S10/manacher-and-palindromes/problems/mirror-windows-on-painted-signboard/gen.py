import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, w, kind = A[1], A[2], A[3]
print(h, w)
for i in range(h):
    if kind == "same":
        row = "a" * w
    elif kind == "two":
        row = "".join(rng.choice("ab") for _ in range(w))
    elif kind == "mostly":
        row = "".join("b" if rng.random() < 0.08 else "a" for _ in range(w))
    elif kind == "halves":
        half = "".join(rng.choice("ab") for _ in range((w + 1) // 2))
        row = half + half[: w // 2][::-1]
    elif kind == "stripes":
        row = ("ab" * w)[i % 2 : i % 2 + w]
    elif kind == "dents":
        row = "a" * w
        if rng.random() < 0.2:
            j = rng.randrange(w)
            row = row[:j] + "b" + row[j + 1 :]
    else:
        row = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(w))
    print(row)
