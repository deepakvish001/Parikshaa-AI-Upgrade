import sys


def shrink(ring, k):
    changed = True
    while changed:
        changed = False
        for s in range(len(ring)):
            size = k[ring[s]]
            if size <= len(ring) and all(ring[(s + j) % len(ring)] == ring[s] for j in range(size)):
                gone = {(s + j) % len(ring) for j in range(size)}
                ring = [x for i, x in enumerate(ring) if i not in gone]
                changed = True
                break
    return ring


def same(a, b):
    if len(a) != len(b):
        return False
    if not a:
        return True
    return any(d[i:] + d[:i] == b for d in (a, a[::-1]) for i in range(len(a)))


data = list(map(int, sys.stdin.read().split()))
m, c = data[0], data[1]
k = [0] + data[2:2 + c]
at = 2 + c
rings, answer = [], []
for j in range(m):
    r = data[at]
    ring = []
    for q in range(r):
        ring += [data[at + 1 + 2 * q]] * data[at + 2 + 2 * q]
    at += 1 + 2 * r
    rings.append(shrink(ring, k))
    answer.append(next(i + 1 for i in range(j + 1) if same(rings[i], rings[j])))
print(*answer)
