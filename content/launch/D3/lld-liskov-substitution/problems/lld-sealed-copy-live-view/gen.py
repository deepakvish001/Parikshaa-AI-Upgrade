import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["fees", "exam", "bus", "lunch", "notice", "holiday", "busy", "2"]
rows, names, drafts = [], [], []
most = 12 if kind != "chain" else 40
def text():
    return " ".join(rng.choice(words) for _ in range(rng.randint(1, 3)))
while len(rows) < q - 2:
    x = rng.random()
    if not drafts or (x < 0.18 and len(names) < most):
        n = rng.choice(["plan", "memo", "letter", "list"]) + str(len(names) + 1)
        k = rng.random()
        if not drafts or (k < 0.2 and kind != "chain"):
            rows.append(f"draft {n}")
            drafts.append(n)
        elif k < 0.3:
            rows.append(f"notice {n} {rng.randint(1, 4)}")
        else:
            old = names[-1] if kind == "chain" else rng.choice(names[:1] + names)
            rows.append(f"{'view' if rng.random() < (0.85 if kind == 'chain' else 0.5) else 'seal'} {n} {old}")
        names.append(n)
    elif x < 0.45:
        rows.append(f"write {rng.choice(drafts if rng.random() < 0.8 else names)} {text()}")
    elif x < 0.57:
        rows.append(f"replace {rng.choice(drafts if rng.random() < 0.8 else names)} {rng.randint(1, 6)} {text()}")
    elif x < 0.65:
        rows.append(f"scribble {rng.choice(names)}")
    elif x < 0.88:
        rows.append(f"read {rng.choice(names)}")
    else:
        rows.append(f"find {rng.choice(words)}")
rows += [f"read {names[-1]}", "find bus"]
print(len(rows))
print("\n".join(rows))
