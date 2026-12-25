import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# args: seed q pool kind. kind: 0 random from a pool, 1 many names and one-letter searches,
# 2 every name starts with the same letter, 3 ties where the longer name comes first in the dictionary,
# 4 the leader of one prefix keeps changing.
q, pool, kind = A[1], A[2], A[3]
print(q)
if kind == 2:
    letters = "abcdefghijklmnopqrstuvwxyz"
    for i in range(q):
        if i < q // 2:
            print("C", "a" + "".join(rng.choice(letters) for _ in range(9)))
        else:
            print("F", "a")
elif kind == 3:
    lines = []
    while len(lines) < q:
        g = "".join(rng.choice("abcdefghij") for _ in range(3))
        short, long = g + "b", g + "a" * rng.randint(3, 6)
        lines += ["C " + short, "C " + long, "F " + g, "F " + g[:2]]
    print("\n".join(lines[:q]))
elif kind == 4:
    names = ["k" + c for c in "abcdef"] + ["ka" + c for c in "abc"]
    for i in range(q):
        if i % 2 == 0:
            print("C", rng.choice(names))
        else:
            print("F", rng.choice(["k", "ka", "kb", rng.choice(names)]))
elif kind == 1:
    letters = "abcdefghijklmnopqrstuvwxyz"
    for i in range(q):
        if i < q // 2:
            print("C", "".join(rng.choice(letters) for _ in range(10)))
        else:
            print("F", rng.choice(letters))
else:
    letters = "abc"
    names = ["".join(rng.choice(letters) for _ in range(rng.randint(1, 4 if q <= 100 else 10))) for _ in range(pool)]
    for i in range(q):
        if i < q - 1 and rng.random() < 0.6:
            print("C", rng.choice(names))
        else:
            w = rng.choice(names)
            print("F", w[:rng.randint(1, min(len(w), 3))])
