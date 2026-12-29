import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, k, keep, period, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
heads = ["holi", "holee", "hori", "bihu", "biha", "bihaa", "lori", "loree", "kajri", "kajari"]
tails = ["", "-geet", "-git", "-gaan", "-dhun", "-ras"]
used, rows = set(), []


def fresh():
    while True:
        s = rng.choice(heads) + rng.choice(tails)
        if s in used:
            s += "-" + "".join(rng.choice("abc") for _ in range(rng.randint(1, 5)))
        if s not in used:
            used.add(s)
            return s


for _ in range(m):
    rows.append([fresh() for _ in range(rng.choice([1, 2, 2, 3, 4]))])
spell = [s for r in rows for s in r]
hot = [rng.choice(rows) for _ in range(4)]
out, now, builds, blocked = [], 0, 0, []
while len(out) < n:
    r = rng.random()
    if rng.random() < 0.3:
        now += rng.choice([1, period // 3, period, 2 * period + 1] if kind != "fast" else [0, 1])
        now = min(now, 10**6)
    if r < (0.45 if kind != "block" else 0.3):
        for _ in range(rng.choice([1, 2, 3, 5])):
            s = rng.choice(rng.choice(hot)) if rng.random() < 0.6 else rng.choice(spell)
            out.append(f"search {now} {s}")
        if rng.random() < 0.05:
            hot = [rng.choice(rows) for _ in range(4)]
    elif r < 0.55 and builds < 60:
        builds += 1
        out.append(f"build {now}")
        out.append("ask " + rng.choice(["h", "b", "l", "k"]))
    elif r < (0.63 if kind != "block" else 0.75):
        p = rng.choice(hot if rng.random() < 0.7 else rows)[0]
        out.append(f"block {p}")
        blocked.append(p)
    elif r < (0.68 if kind != "block" else 0.82) and blocked:
        out.append("unblock " + blocked.pop(rng.randrange(len(blocked))))
    else:
        s = rng.choice(rng.choice(hot)) if rng.random() < 0.5 else rng.choice(spell)
        out.append("ask " + s[:rng.choice([1, 1, 2, 3, 4, 20])])
out = out[:n]
print(len(out) + 1 + m)
print(k, keep, period, m)
print("\n".join(" ".join(r) for r in rows))
print("\n".join(out))
