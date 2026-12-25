import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind, ask = A[1], A[2], A[3]
pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
rng.shuffle(pairs)
label = [1] + [v + 1 for v in perm(n - 1)]
if kind == "full":
    tracks = pairs
elif kind == "path":
    tracks = [(label[i], label[i + 1]) for i in range(n - 1)]
elif kind == "star":
    tracks = [(1, v) for v in range(2, n + 1)]
elif kind == "hub":
    hub = label[1]
    tracks = [(1, hub)] + [(hub, v) for v in range(2, n + 1) if v != hub]
elif kind == "tree":
    tracks = [(label[rng.randrange(i)], label[i]) for i in range(1, n)]
elif kind == "split":
    lone = label[n - 1]
    tracks = [(a, b) for a, b in pairs if lone not in (a, b)]
elif kind == "nearfull":
    tracks = pairs[rng.randint(1, 3):]
elif kind == "sparse":
    tracks = [(label[rng.randrange(i)], label[i]) for i in range(1, n)]
    have = {frozenset(t) for t in tracks}
    tracks += [t for t in pairs if frozenset(t) not in have][:n // 2]
else:
    tracks = pairs[:rng.randint(0, len(pairs))]
tracks = [(a, b) if rng.random() < 0.5 else (b, a) for a, b in tracks]
rng.shuffle(tracks)
near = [0] * n
for a, b in tracks:
    near[a - 1] |= 1 << (b - 1)
    near[b - 1] |= 1 << (a - 1)
memo = {(1 << n) - 1: 1}
stack = [1]
while stack:
    mask = stack[-1]
    if mask in memo:
        stack.pop()
        continue
    nexts = [mask | 1 << v for v in range(n) if not mask >> v & 1 and near[v] & mask]
    todo = [x for x in nexts if x not in memo]
    if todo:
        stack.extend(todo)
    else:
        memo[mask] = sum(memo[x] for x in nexts)
total = memo[1]
if ask == "first":
    k = 1
elif ask == "last":
    k = max(1, total)
elif ask == "over":
    k = total + 1
elif ask == "huge":
    k = 10**18
elif ask == "wrap":
    k = min(10**18, (1 << 32) * rng.randint(total // (1 << 32) + 1, 10**8) + 1)
elif ask == "late":
    k = max(1, total - rng.randint(0, total // 10))
else:
    k = rng.randint(1, max(1, total))
print(n, len(tracks), k)
for a, b in tracks:
    print(a, b)
