import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def word(i):
    s = ""
    i += 1
    while i:
        i -= 1
        s = chr(97 + i % 26) + s
        i //= 26
    return s
def pattern(names, depth):
    size = rng.randint(1, depth)
    words = [rng.choice(names + ["*"]) for _ in range(size)]
    if rng.random() < 0.3:
        words[-1] = "**"
    return "/" + "/".join(words)
def path(names, depth):
    return "/" + "/".join(rng.choice(names) for _ in range(rng.randint(1, depth)))
if kind in ("small", "tight", "churn", "deep"):
    names = ["a", "b"]
    depth = 4 if kind == "deep" else 3
    w = rng.randint(1, 5)
    print(w, q)
    t = 0
    for i in range(q):
        x = rng.random()
        if x < (0.45 if kind == "churn" else 0.35) or i < 2:
            print("ADD", pattern(names, depth), rng.choice(["p", "r", "s", "u", "v"]), rng.randint(0, 2 if kind == "tight" else 3))
        elif x < (0.65 if kind == "churn" else 0.42):
            print("DEL", pattern(names, depth))
        else:
            t += rng.choice([0, 0, 1, 1, 2, w])
            print("CALL", t, path(names, depth))
elif kind == "many":
    half = q // 2
    w = 10**9
    print(w, q)
    for i in range(half):
        print("ADD", "/api/" + word(i), "s" + word(i % 26), rng.choice([0, 1, 10**9]))
    for i in range(q - half):
        x = word(rng.randint(0, half - 1))
        print("CALL", i, "/api/" + x)
else:
    w = 10**9 if kind == "full" else 50
    print(w, q)
    for i in range(min(q, 200)):
        print("ADD", pattern(["a", "b", "c"], 6), word(i % 30), rng.randint(0, 40))
    t = 10**9 - q
    for i in range(min(q, 200), q):
        t += 1
        print("CALL", t, path(["a", "b", "c"], 6))
