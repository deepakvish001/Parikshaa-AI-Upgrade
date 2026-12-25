import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
al = {"one": "a", "two": "ab", "words": "ha ", "mix": "abc "}[kind]
def text(k):
    s = [rng.choice(al) for _ in range(k)]
    if s[0] == " ":
        s[0] = al[0]
    if s[-1] == " ":
        s[-1] = al[0]
    for j in range(1, k):
        if s[j] == " " and s[j - 1] == " ":
            s[j] = al[0]
    return "".join(s)
script = text(n)
print(script)
print(q)
for _ in range(q):
    k = rng.randint(1, min(n, 20 if n > 30 else 4))
    i = rng.randint(0, n - k)
    p = script[i:i + k].strip()
    if not p or rng.randint(1, 4) == 1:
        p = text(k)
    print(p)
