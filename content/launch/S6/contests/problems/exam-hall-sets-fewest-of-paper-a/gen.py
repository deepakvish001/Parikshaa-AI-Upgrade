import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


n, m, k, kind = A[1], A[2], A[3], A[4]
truth = [rng.randint(0, 1) for _ in range(n + 1)]
rules = []
def fits(u, v):
    return (u, v, truth[u] ^ truth[v])
if kind in ("good", "onebad", "clash", "noise"):
    rules = [fits(u, v) for u, v in edges(n, m)]
    if kind == "onebad" and rules:
        i = rng.randrange(len(rules))
        u, v, w = rules[i]
        rules[i] = (u, v, 1 - w)
    if kind == "noise":
        rules = [(u, v, rng.randint(0, 1)) for u, v, w in rules]
elif kind in ("chain", "chainbad"):
    p = perm(n)
    rules = [fits(p[i], p[i - 1]) for i in range(n - 1, 0, -1)]
    if kind == "chainbad":
        u, v, w = fits(p[0], p[-1])
        rules.append((u, v, 1 - w))
elif kind == "linechain":
    # rules listed from the far end, so one sweep moves a set by one student
    rules = [fits(i - 1, i) for i in range(n, 1, -1)]
elif kind == "star":
    rules = [fits(1, i) for i in range(2, n + 1)]
if kind != "linechain":
    rng.shuffle(rules)
who = rng.sample(range(1, n + 1), min(k, n))
flip = rng.randint(0, 1)
given = [[x, "AB"[truth[x] ^ flip]] for x in who]
if kind == "clash" and given:
    i = rng.randrange(len(given))
    given[i][1] = "A" if given[i][1] == "B" else "B"
print(n, len(rules), len(given))
for u, v, w in rules:
    print(u, v, w)
for x, s in given:
    print(x, s)
