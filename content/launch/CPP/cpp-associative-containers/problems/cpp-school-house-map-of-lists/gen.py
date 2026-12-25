import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = {"one": ["red"], "two": ["red", "blue"]}.get(kind, ["red", "blue", "green", "gold"])
if kind == "many":
    names = sorted(set("".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 10))) for _ in range(300)))
print(q)
for i in range(q):
    if kind == "full":
        t = 1 if i < q // 2 else 2
        h = "red"
    elif kind == "board":
        t = 1 if i < q // 2 else 4
        h = "".join(chr(97 + (i // 26 ** k) % 26) for k in range(3))
    else:
        t = rng.choice([1, 1, 1, 2, 3, 3, 4] if kind != "leave" else [1, 3, 3, 2, 4])
        h = rng.choice(names)
    if t == 1:
        print(1, h, rng.randint(1, 100000 if kind != "two" else 5))
    elif t == 4:
        print(4)
    else:
        print(t, h)
