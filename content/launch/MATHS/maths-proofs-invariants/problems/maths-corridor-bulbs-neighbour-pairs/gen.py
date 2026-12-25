import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = [rng.choice("01") for _ in range(n)]
elif kind == "all":
    s = ["1"] * n
elif kind == "none":
    s = ["0"] * n
elif kind == "ends":
    s = ["0"] * n
    s[0] = "1"
    s[-1] = "1"
elif kind == "sparse":
    s = ["0"] * n
    for i in rng.sample(range(n), min(n, 2 * rng.randint(1, 2))):
        s[i] = "1"
else:
    s = [rng.choice("01") for _ in range(n)]
if kind in ("odd", "even", "bigodd"):
    want = 0 if kind == "even" else 1
    if s.count("1") % 2 != want:
        i = rng.randrange(n)
        s[i] = "0" if s[i] == "1" else "1"
print(n)
print("".join(s))
