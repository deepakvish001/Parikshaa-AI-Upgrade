import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, kind, mode = A[1], A[2], A[3], A[4], A[5]
base = []
if kind == "path":
    base = [(i, i + 1) for i in range(1, n)]
elif kind == "ring":
    base = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else [(1, 2)]
elif kind == "twin":
    base = [e for i in range(1, n) for e in ((i, i + 1), (i + 1, i))]
elif kind == "tree":
    base = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
elif kind == "binary":
    base = [(i // 2, i) for i in range(2, n + 1)]
elif kind == "star":
    base = [(1, i) for i in range(2, n + 1)]
elif kind == "comb":
    half = n // 2
    base = [(i, i + 1) for i in range(1, half)] + [(i, i + half) for i in range(1, half + 1)]
elif kind == "ladder":
    half = n // 2
    base = [e for i in range(1, half) for e in ((i, i + 1), (i + half, i + half + 1))]
    base += [(i, i + half) for i in range(1, half + 1, 7)]
elif kind == "beads":
    # small rings on a string
    for i in range(1, n - 3, 4):
        base += [(i, i + 1), (i + 1, i + 2), (i + 2, i), (i + 2, i + 3), (i + 3, i + 4)]
if kind in ("path", "tree", "binary", "comb", "star"):
    base = base[:m]
elif len(base) > m:
    base = base[:m]
names = [0] + perm(n)


def near_pair():
    a = rng.randint(1, n)
    b = min(n, a + rng.randint(1, 12))
    if a == b:
        a -= 1
    return a, b


def any_pair():
    a = rng.randint(1, n)
    b = rng.randint(1, n - 1)
    return a, b + (b >= a)


while len(base) < m:
    base.append(any_pair() if kind == "random" else near_pair())
rng.shuffle(base)
print(n, m, q)
for a, b in base:
    print(names[a], names[b])
tunnels = list(base)
alive = list(range(m))
shut = []
asked = False
goal = [any_pair() for _ in range(4)]
if kind == "path":
    goal[0] = (1, n)
for step in range(q):
    x = rng.random()
    if mode == "turns":
        x = 0.9 if step % 2 else (0.1 if step % 4 else 0.4)
    elif mode == "heal":
        # at most two tunnels are shut at any time, so most teams still get through
        x = 0.9 if step % 2 else 0.1 if len(shut) == 2 or shut and rng.random() < 0.5 else 0.4
    elif mode == "asks":
        x = 0.9 if x > 0.05 else x * 10
    elif mode == "fall":
        x = 0.9 if x > 0.6 else 0.4
    elif mode == "dig":
        x = 0.9 if x > 0.5 else 0.1
    elif mode == "late":
        x = 0.9 if step >= q // 2 else 0.4 if step % 3 else 0.1
    if (step == q - 1 and not asked) or x >= 0.6 or (0.3 <= x and not alive):
        asked = True
        y = rng.random()
        a, b = rng.choice(goal) if y < 0.4 else near_pair() if y < 0.5 else any_pair()
        if rng.random() < 0.03:
            b = a
        print(3, names[a], names[b])
    elif x < 0.3:
        y = rng.random()
        if shut and (y < 0.6 or mode == "heal"):
            a, b = tunnels[shut.pop(rng.randrange(len(shut)))]
        elif kind == "random" or y > 0.97 or mode == "dig":
            a, b = any_pair()
        else:
            a, b = near_pair()
        alive.append(len(tunnels))
        tunnels.append((a, b))
        print(1, names[a], names[b])
    else:
        k = rng.randrange(len(alive))
        alive[k], alive[-1] = alive[-1], alive[k]
        i = alive.pop()
        shut.append(i)
        print(2, i + 1)
