import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
words = ["Maths", "maths", "C++", "c", "A.I", "AxI", "(2)", "2", "Why?", "Wh", "Tales", "#1", "of", "Sea-1"]
queries = ["c++", "a.i", "(2)", "why?", "maths", "s o", "#1", "C", ".", "tales", "-1", "+"]
for _ in range(t):
    n = hi if kind == "full" else rng.randint(0, hi)
    print(n)
    print(rng.choice(queries[:6] if kind == "marks" else queries))
    for _ in range(n):
        title = " ".join(rng.choice(words) for _ in range(rng.randint(1, 3)))
        pad = 0 if kind == "clean" else 4
        print("|" + " " * rng.randint(0, pad) + title + " " * rng.randint(0, pad) + "|")
