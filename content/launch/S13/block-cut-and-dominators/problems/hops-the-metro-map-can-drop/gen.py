import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


# n stations, k lines, m walkways that skip at most span places in travel order; lean: how much line 1 dominates
n, k, m, span, lean = A[1], A[2], A[3], A[4], A[5]
owner = list(range(k)) + [0 if rng.randint(1, 100) <= lean else rng.randrange(k) for _ in range(n - k)]
rng.shuffle(owner)
name = perm(n)
lines, seen, last = [[] for _ in range(k)], set(), [None] * k
for i, c in enumerate(owner):
    lines[c].append(name[i])
    if last[c] is not None:
        seen.add((last[c], i))
    last[c] = i
walks, tries = [], 0
while len(walks) < m and tries < 20 * m and n > 1:
    tries += 1
    i = rng.randint(0, n - 2)
    j = rng.randint(i + 1, min(n - 1, i + span))
    if (i, j) not in seen:
        seen.add((i, j))
        walks.append((name[i], name[j]))
rng.shuffle(lines)
print(n, k, len(walks))
for stations in lines:
    print(len(stations), *stations)
for u, v in walks:
    print(u, v)
