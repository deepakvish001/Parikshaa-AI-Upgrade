import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
q = A[1]
words = ["pen", "map", "cap", "ink", "bag", "tea", "bus", "art", "gym", "lab"]
kinds = ["now", "soon", "later"]
print(q)
for i in range(q):
    who = rng.choice(["bus", "school"])
    k = rng.choice(kinds)
    if kind in kinds:
        k = kind
    if kind == "allbus":
        who = "bus"
    if kind == "office-first":
        who = "school" if i < q // 2 else "bus"
    if kind == "alternate":
        who = ["school", "bus"][i % 2]
        k = "soon" if i % 4 < 2 else "later"
    w = rng.choice(words) if rng.random() < 0.5 else "".join(rng.choice("acdefghij") for _ in range(rng.randint(1, 8)))
    print(who, k, w)
