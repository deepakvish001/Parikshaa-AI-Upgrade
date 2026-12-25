import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "poll":
    half = q // 2
    for i in range(q):
        if i < half:
            print("add", rng.randint(1, 100000), i + 1, rng.randint(0, 1000))
        else:
            print("best")
else:
    S, T, L = {"tight": (2, 2, 2), "ties": (4, 4, 1), "mix": (3, 5, 9), "big": (100000, 100000, 1000), "same": (30, 1000, 0)}[kind]
    def cow():
        return (rng.randint(1, S), rng.randint(1, T))
    for i in range(q):
        r = rng.randint(1, 100)
        s, t = cow()
        v = rng.randint(0, L)
        if r <= 30:
            print("add", s, t, v)
        elif r <= 45:
            print("milk", s, t, v)
        elif r <= 57:
            print("move", s, t, rng.randint(1, S))
        elif r <= 67:
            print("gone", s, t)
        elif r <= 88:
            print("best")
        else:
            a = (s, t, v)
            b = list(a)
            how = rng.randint(0, 3)
            if how == 1:
                b[2] = rng.randint(0, L)
            elif how == 2:
                b[rng.randint(0, 1)] = rng.randint(1, min(S, T))
            elif how == 3:
                b = [*cow(), v]
            print("twin", *a, *b)
