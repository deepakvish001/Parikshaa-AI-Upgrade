import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, size, kind = A[1], A[2], A[3]
print(m)
for _ in range(m):
    L = size if kind == "full" else rng.randint(1, size)
    top = 3 if kind != "big" else 1000
    tape = [rng.randint(1, top) for _ in range(L)]
    if kind == "spoiled":
        tape = [0 if rng.randint(1, 3) > 1 else x for x in tape]
    elif kind != "clean":
        tape = [0 if rng.randint(1, 4) == 1 else x for x in tape]
    cut = L - 1 if kind in ("full", "clean") else rng.randint(0, L - 1)
    tape[cut] = -1
    s = 0 if kind in ("full", "never", "spoiled") else rng.randint(0, top)
    if kind == "stop" and cut > 0:
        tape[0] = max(tape[0], 1)
        s = rng.choice([x for x in tape[:cut] if x > 0])
    print(s, L, *tape)
