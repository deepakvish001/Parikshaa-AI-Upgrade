import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, places, k, top, kind = A[0], A[1], A[2], A[3], A[4], A[5]
head = [f"{places} {k}"]
for _ in range(k):
    head.append(f"{rng.randint(1, max(1, min(10**6, 3 * places)))} {rng.randint(0, places)}")
there, left, out = set(), [], []
while len(out) < n:
    r = rng.random()
    if r < (0.45 if kind == "full" else 0.28):
        p = rng.randint(1, top)
        there.add(p)
        out.append(f"add {p}")
    elif r < 0.55 and there and kind != "full":
        p = rng.choice(sorted(there))
        there.remove(p)
        left.append(p)
        out.append(f"gone {p}")
    elif r < 0.60 and kind != "full":
        out.append("clean")
    elif r < 0.68:
        out.append("marked")
    else:
        r = rng.random()
        if r < 0.3 and there:
            p = rng.choice(sorted(there))
        elif r < 0.6 and left:
            p = rng.choice(left)
        else:
            p = rng.randint(1, top)
        out.append(f"find {p}")
print(len(head) + len(out))
print("\n".join(head + out))
