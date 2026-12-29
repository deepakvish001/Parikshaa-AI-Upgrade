import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "mina", "john", "omar"]
texts = ["rain", "exam-over", "lunch", "match-today", "exam", "rainy-match", "tea"]
words = ["exam", "rain", "match", "tea"]
rows = [f"join {x}" for x in names[:4]]
for a in names[:3]:
    for b in names[:4]:
        if a != b and rng.random() < 0.7:
            rows.append(f"follow {a} {b}")
made = 0
who = lambda: rng.choice(names[:3] + names)


def num():
    return rng.randint(1, max(1, made + 1))


share = 0.45 if kind == "large" else 0.25
while len(rows) < q:
    x = rng.random()
    if x < share:
        rows.append(f"post {who()} {rng.choice(texts)}")
        made += 1
    elif x < 0.5:
        r = 0 if rng.random() < 0.4 else num()
        rows.append(f"page {who()} {r} {rng.randint(1, 4) if kind != 'large' else rng.randint(1, 50)}")
    elif x < 0.57:
        rows.append(f"newer {who()} {rng.randint(0, made)}")
    elif x < 0.67:
        rows.append(f"follow {who()} {who()}")
    elif x < 0.71:
        rows.append(f"unfollow {who()} {who()}")
    elif x < (0.77 if kind == "blocks" else 0.73):
        rows.append(f"block {who()} {who()}")
    elif x < 0.80:
        rows.append(f"unblock {who()} {who()}")
    elif x < 0.86:
        rows.append(f"hide {who()} {num()}")
    elif x < 0.91:
        rows.append(f"delete {who()} {num()}")
    elif x < 0.96:
        rows.append(f"edit {who()} {num()} {rng.choice(texts)}")
    elif x < 0.975:
        rows.append(f"noword {who()} {rng.choice(words)}" if rng.random() < 0.7 else f"noauthor {who()} {who()}")
    elif x < 0.98:
        rows.append(f"join {who()}")
    else:
        rows.append(f"net {rng.choice(['main', 'main', 'side'])}")
rows = rows[: q - 1] + ["page asha 0 3"]
print(len(rows))
print("\n".join(rows))
