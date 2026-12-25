import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]


def word():
    if kind == "long":
        return "".join(rng.choice("abcxyz") for _ in range(8))
    if kind == "same":
        return "a"
    return rng.choice(["lamp", "fan", "cam", "hat", "coat", "mic", "a", "zz"])


fixed = {"fine": 0, "light": 1, "camera": 2, "actor": 3, "check": 4, "rain": 5}
print(t)
for i in range(t):
    fail = fixed[kind] if kind in fixed else rng.randint(0, 5)
    print(word(), word(), word(), fail)
