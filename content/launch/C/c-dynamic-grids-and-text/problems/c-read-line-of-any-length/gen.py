import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
kind = A[1]
al = string.ascii_letters + string.digits
def word(n, spaces=True):
    if n == 0:
        return ""
    s = [rng.choice(al + ("   " if spaces else "")) for _ in range(n)]
    if s[0] == " ":
        s[0] = "a"
    if s[-1] == " ":
        s[-1] = "z"
    for i in range(1, n):
        if s[i] == " " and s[i - 1] == " ":
            s[i] = "q"
    return "".join(s)
if kind == "tiny":
    out = [rng.choice(["", "a", "b", "ab", "a b", "ab"]) for _ in range(A[2])]
elif kind == "short":
    out = [word(rng.randint(0, 12)) for _ in range(A[2])]
elif kind == "many":
    out = [word(rng.randint(0, 250)) for _ in range(1000)]
elif kind == "long":
    out = [word(100000), word(rng.randint(5000, 70000)), "", word(100000)]
elif kind == "twins":
    a = word(100000)
    out = [a, a, a[:-1] + ("x" if a[-1] != "x" else "y")]
else:
    base = int(A[2])
    out = []
    for d in (-2, -1, 0, 1, 2):
        out.append(word(base + d))
    out.append(out[-1])
print("\n".join(out + ["."]))
