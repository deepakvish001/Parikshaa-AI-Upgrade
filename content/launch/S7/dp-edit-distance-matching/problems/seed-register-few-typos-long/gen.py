import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind size slips k. Extra kinds aimed at near-miss solutions: exactk, over, shift, tail, gap, swaps.
kind, size, slips, k = A[1], A[2], A[3], A[4]

if kind in ("exactk", "over", "shift", "tail", "gap", "swaps"):
    a = "".join(rng.choice("abcdefgh") for _ in range(size))
    b = list(a)
    if kind in ("exactk", "over"):
        for i in rng.sample(range(size), slips):
            b[i] = "z"
    elif kind == "shift":
        b = b[1:] + ["z"]
    elif kind == "tail":
        b = b + ["z"] * slips
    elif kind == "gap":
        b = ["z"] * slips + b
    else:
        for i in rng.sample(range(0, size - 1, 2), slips):
            b[i], b[i + 1] = b[i + 1], b[i]
    print(a)
    print("".join(b))
    print(k)
    sys.exit()

letters = "a" if kind == "same" else "ab" if kind == "small" else "abcdefgh"
n = rng.randint(1, size) if kind == "small" else size
a = "".join(rng.choice(letters) for _ in range(n))
b = list(a)
for _ in range(slips):
    i = rng.randrange(len(b))
    op = rng.randint(0, 2)
    if op == 0:
        b[i] = "z"
    elif op == 1 and len(b) < 10**5:
        b.insert(i, "z")
    elif len(b) > 1:
        del b[i]
print(a)
print("".join(b))
print(k)
