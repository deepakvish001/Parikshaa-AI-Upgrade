import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
duties = "LSC"
secret = [rng.choice(duties) for _ in range(n)]
blocked = [rng.choice([d for d in duties if d != secret[i]]) for i in range(n)]
rules = []


def pair():
    a = rng.randrange(n)
    b = rng.randrange(n - 1)
    return a, b + (b >= a)


if kind in ("planted", "planted-diff"):
    while n > 1 and len(rules) < m:
        a, b = pair()
        same = int(secret[a] == secret[b])
        if kind == "planted-diff" and same and rng.random() < 0.8:
            continue
        rules.append((a, b, same))
elif kind == "random":
    blocked = [rng.choice(duties) for _ in range(n)]
    while n > 1 and len(rules) < m:
        a, b = pair()
        rules.append((a, b, int(rng.random() < 0.35)))
elif kind == "one-blocked":
    blocked = [rng.choice(duties)] * n
    free = [d for d in duties if d != blocked[0]]
    secret = [rng.choice(free) for _ in range(n)]
    order = perm(n)
    for i in range(1, n):
        a, b = order[i - 1] - 1, order[i] - 1
        rules.append((a, b, int(secret[a] == secret[b])))
    rules = rules[:m]
elif kind in ("chain", "broken-chain"):
    # a long chain of "same" demands that must fight its way to one duty
    blocked = ["L"] * n
    blocked[n - 1] = "S"
    for i in range(n - 1):
        rules.append((i, i + 1, 1))
    if kind == "broken-chain":
        blocked[0] = "C"
    rules = rules[:m]
    rules.reverse()
elif kind == "backwards":
    # the first people look free; only the last one settles the whole line
    blocked = ["L"] * n
    blocked[n - 1] = "S"
    for i in range(n - 1):
        rules.append((i + 1, i, 1))
    rules = rules[:m]
print(n, len(rules))
print("".join(blocked))
for a, b, k in rules:
    print(a + 1, b + 1, k)
