import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, hubs, share, switches, busy, top = A[1], A[2], A[3], A[4], A[5], A[6], A[7], A[8]
# share: percent of roads that touch one of the hubs; switches: percent of events 3; busy: percent of events at the hubs
pairs = set()
if share == 100 and hubs * (n - hubs) == m:
    pairs = {(a, b) for a in range(1, hubs + 1) for b in range(hubs + 1, n + 1)}
while len(pairs) < m:
    a = rng.randint(1, hubs) if rng.randint(1, 100) <= share else rng.randint(1, n)
    b = rng.randint(1, n)
    if a != b and (a, b) not in pairs and (b, a) not in pairs:
        pairs.add((a, b))
roads = [pair if rng.random() < 0.5 else pair[::-1] for pair in sorted(pairs)]
rng.shuffle(roads)
print(n, m, q)
for a, b in roads:
    print(a, b)
at_hubs = [i for i, pair in enumerate(roads, 1) if min(pair) <= hubs]
hot = [rng.randint(1, m) for _ in range(max(2, m // 60))]
hot += [rng.choice(at_hubs) for _ in range(len(hot))] if at_hubs else []
last = 0
for i in range(q):
    luck = rng.randint(1, 100)
    if i < q - 1 and luck <= switches:
        last = rng.choice(hot)
        print(3, last)
        continue
    v = rng.randint(1, hubs) if rng.randint(1, 100) <= busy else rng.randint(1, n)
    if last and rng.random() < 0.3:
        v = rng.choice(roads[last - 1])
    if i < q - 1 and rng.random() < 0.5:
        print(1, v, rng.randint(1, top) if top > 0 else -top)
    else:
        print(2, v)
