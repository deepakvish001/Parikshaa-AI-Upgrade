import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
s = ["0"] * n
if kind == "random":
    s = [rng.choice("01") for _ in range(n)]
elif kind == "sparse":
    for i in rng.sample(range(n), min(n, 2 * rng.randint(0, 2))):
        s[i] = "1"
elif kind == "even":
    s = [rng.choice("01") for _ in range(n)]
    if s.count("1") % 2:
        i = rng.randrange(n)
        s[i] = "1" if s[i] == "0" else "0"
elif kind == "full":
    s = ["1"] * n
elif kind == "ends":
    s[0] = s[-1] = "1"
elif kind == "odd":
    s = ["1"] * (n if n % 2 else n - 1) + ["0"] * (0 if n % 2 else 1)
elif kind == "dark":
    pass
elif kind == "gaps":
    step = max(1, n // 20)
    for i in range(0, n - n % (2 * step), step):
        s[i] = "1"
elif kind == "two":
    a = n // 2 - 1
    s[0] = s[a] = s[a + 1] = s[-1] = "1"
print("".join(s))
