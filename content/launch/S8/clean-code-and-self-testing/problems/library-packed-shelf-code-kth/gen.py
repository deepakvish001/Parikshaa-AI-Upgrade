import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
if mode == "small":
    def make(depth):
        out, n = "", 0
        for _ in range(rng.randint(1, 3)):
            if depth < 2 and rng.random() < 0.4:
                t, (s, m) = rng.randint(1, 4), make(depth + 1)
                out += f"{t}({s})"
                n += t * m
            else:
                out += rng.choice(AB[:4])
                n += 1
        return out, n
    code, n = make(0)
    print(code)
    print(rng.randint(1, n + 2))
elif mode == "huge":
    core = "XYZ"
    for t in (10**9, 10**8):
        core = f"{t}({core})" + rng.choice(AB)
    print(core)
    print(rng.randint(10**16, 3 * 10**17))
elif mode == "deep":
    d = A[2]
    print("1(A" * d + "B" + ")" * d)
    print(rng.randint(d - 5, d + 1))
else:
    m = A[2]
    body = "".join(rng.choice(["AB", "3(CD)", "2(E2(F))"]) for _ in range(m))
    print("1000000000(" + body + ")")
    print(rng.randint(10**9, 10**10))
