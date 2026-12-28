import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
def word(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))
for _ in range(t):
    big = kind in ("full", "chain", "few")
    n = size if big else rng.randint(1, size)
    letters = "abdeiklmnoprstu" if big else rng.choice(["ab", "abs", "ans"])
    table, rules, seen, rows = {}, {}, set(), []
    for _ in range(100 if big else rng.randint(0, 7)):
        s = word("aeinosy" if big else letters, 1, 6 if big else 4)
        rules[s] = word(letters, 0, len(s) - 1)[:len(s) - 1] if rng.random() < 0.5 else ""
    if kind == "chain":
        rules = {"s": "", "ss": "s", "n": "", "en": "e", "e": ""}
    m = rng.randint(1, 3) if kind != "deep" else 1
    top = {"full": n // 4, "few": 3}.get(kind, rng.randint(1, 5))
    tries = 0
    while len(rows) < n and tries < 20 * n:
        tries += 1
        if kind == "chain":
            w = word("abdikl", 3, 6) + word("sne", 4, 14)
        elif big:
            w = word(letters, 3, 6) + "".join(rng.choice(sorted(rules)) for _ in range(rng.randint(0, 2)))
        else:
            w = word(letters, 1, 8)
        w = w[:20]
        if w not in seen:
            seen.add(w)
            rows.append((w, rng.randint(1, top)))
    for _ in range(1000 if kind == "full" else rng.randint(0, 5)):
        a = rng.choice(rows)[0]
        a = a[:rng.randint(1, len(a))]
        table[a] = rng.choice([word(letters, 1, 5), rng.choice(rows)[0]])
    out.append("%d %d %d %d" % (len(rows), len(table), len(rules), m))
    out += ["%s %d" % x for x in rows]
    out += ["%s %s" % x for x in table.items()]
    out += ["%s %s" % (a, b or "-") for a, b in rules.items()]
print("\n".join(out))
