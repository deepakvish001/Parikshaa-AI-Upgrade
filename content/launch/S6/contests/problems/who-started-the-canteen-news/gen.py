import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
ids = list(range(1, n + 1))
rng.shuffle(ids)
if kind == "path":
    pairs = [(ids[i - 1], ids[i]) for i in range(1, n)]
elif kind == "star":
    pairs = [(ids[0], ids[i]) for i in range(1, n)]
elif kind == "tree":
    pairs = [(ids[rng.randrange(i)], ids[i]) for i in range(1, n)]
elif kind == "cycle":
    pairs = [(ids[i - 1], ids[i]) for i in range(n)]
elif kind == "ladder":
    half = n // 2
    pairs = [(ids[i - 1], ids[i]) for i in range(1, half)]
    pairs += [(ids[half + i - 1], ids[half + i]) for i in range(1, half)]
    pairs += [(ids[i], ids[half + i]) for i in range(half)]
elif kind == "two":
    half = n // 2
    pairs = [(ids[rng.randrange(i)], ids[i]) for i in range(1, half)]
    pairs += [(ids[half + rng.randrange(i)], ids[half + i]) for i in range(1, n - half)]
else:
    most = min(m, n * (n - 1) // 2)
    seen = set()
    while len(seen) < most:
        u, v = rng.sample(ids, 2) if n > 1 else (1, 1)
        seen.add((min(u, v), max(u, v)))
    pairs = sorted(seen)
    rng.shuffle(pairs)
near = [[] for _ in range(n + 1)]
for u, v in pairs:
    near[u].append(v)
    near[v].append(u)
start = ids[0] if kind == "star" and rng.random() < 0.5 else rng.choice(ids)
heard = [-1] * (n + 1)
heard[start] = 0
line = [start]
for x in line:
    for y in near[x]:
        if heard[y] < 0:
            heard[y] = heard[x] + 1
            line.append(y)
k = min(k, len(line))
if kind == "star":
    who = rng.sample([x for x in ids[1:]], min(k, n - 1)) or [1]
    start = ids[0]
    said = [(s, 1) for s in who]
else:
    who = rng.sample(line, k)
    said = [(s, heard[s]) for s in who]
mode = A[5] if len(A) > 5 else 0
if mode == 1:
    # one memory is shifted, so often nobody fits
    i = rng.randrange(len(said))
    s, d = said[i]
    said[i] = (s, d + rng.choice([1, 2]))
elif mode == 2:
    said = [(s, rng.randint(0, 4)) for s, d in said]
print(n, len(pairs), len(said))
for u, v in pairs:
    print(u, v)
for s, d in said:
    print(s, d)
