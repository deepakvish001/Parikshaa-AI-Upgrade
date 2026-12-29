import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "john", "zoya"]
words = ["exam", "bus", "hi", "tea", "exams", "ravi"]
boxes = {"main": []}
at = "main"
rows = []
def ask():
    return rng.choice(["count", f"search {rng.choice(words)}", f"search {rng.choice(words)}", "export", "people", f"searchall {rng.choice(words)}"])
while len(rows) < q - 1:
    x = rng.random()
    depth = boxes[at]
    if x < (0.12 if kind == "boxes" else 0.04):
        at = rng.choice(["main", "class", "family"])
        boxes.setdefault(at, [])
        rows.append(f"inbox {at}")
    elif x < 0.3:
        k = rng.randint(1, 4 if kind != "large" else 5)
        rows.append(f"text {rng.choice(people)} {k} " + " ".join(rng.choice(words) for _ in range(k)))
        depth.append(0)
    elif x < 0.38:
        rows.append(f"voice {rng.choice(people)} {rng.randint(1, 600)}")
        depth.append(0)
    elif x < 0.6:
        ok = [i for i, d in enumerate(depth) if d < 8]
        if ok:
            i = max(rng.choice(ok) for _ in range(3 if kind == "deep" else 1))
            rows.append(f"forward {rng.choice(people)} {i + 1}")
            depth.append(depth[i] + 1)
    else:
        rows.append(ask())
rows.append(ask())
print(q)
print("\n".join(rows))
