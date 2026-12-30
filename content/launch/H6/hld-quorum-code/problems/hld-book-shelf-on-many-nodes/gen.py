import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, lines_, n, w, r, kind = A[0], A[1], A[2], A[3], A[4], A[5]
books = ["atlas", "poems", "maths", "gita", "tales"][: 2 if kind == "few" else 5]
out, down = [], set()
while len(out) < lines_:
    p = rng.random()
    if p < (0.3 if kind == "shaky" else 0.2):
        i = rng.randrange(n)
        if i in down:
            down.remove(i)
            out.append(f"up {i}")
        elif len(down) < n - (0 if rng.random() < 0.2 else 1):
            down.add(i)
            out.append(f"down {i}")
    elif p < 0.5:
        out.append(f"write {rng.choice(books)} {rng.choice('ABCDEF')}{rng.randint(1, 40)}")
    else:
        out.append(f"read {rng.choice(books)} {rng.randrange(n)}")
print(len(out) + 1)
print(n, w, r)
print("\n".join(out))
