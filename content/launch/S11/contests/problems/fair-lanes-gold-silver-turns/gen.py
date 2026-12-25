import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
lanes = []
def cycle(stalls):
    # a closed walk of even length with alternating colours
    for k in range(len(stalls)):
        lanes.append([stalls[k], stalls[(k + 1) % len(stalls)], "G" if k % 2 == 0 else "S"])
def walk(first, length, n):
    while True:
        s = [first]
        for _ in range(length - 1):
            x = rng.randint(1, n)
            while x == s[-1]:
                x = rng.randint(1, n)
            s.append(x)
        if s[-1] != first:
            return s
if kind in ("joined", "apart", "swap", "odd", "extra"):
    n, m = A[2], A[3]
    if kind == "apart":
        half = n // 2
        cycle(walk(1, max(2, (m // 4) * 2), half))
        lo = half + 1
        for _ in range(1):
            s = walk(1, max(2, (m // 4) * 2), n - half)
            cycle([x + half for x in s])
    else:
        seen = [1]
        left = m
        while left >= 2:
            size = 2 * rng.randint(1, min(left // 2, 3))
            s = walk(rng.choice(seen), size, n)
            cycle(s)
            seen += s
            left -= size
        if kind == "swap":
            i = rng.randrange(len(lanes))
            lanes[i][2] = "S" if lanes[i][2] == "G" else "G"
        elif kind == "odd":
            lanes.pop()
        elif kind == "extra":
            a, b = rng.sample(range(1, n + 1), 2)
            lanes.append([a, b, "G"])
            lanes.append([a, b, "G"])
elif kind == "random":
    n, m = A[2], A[3]
    for _ in range(m):
        a, b = rng.sample(range(1, n + 1), 2)
        lanes.append([a, b, rng.choice("GS")])
elif kind == "flower":
    m = A[2]
    n = m // 2 + 1
    for leaf in range(2, m // 2 + 2):
        cycle([1, leaf])
elif kind == "chain":
    m = A[2]
    n = m // 2 + 1
    for s in range(1, m // 2 + 1):
        cycle([s, s + 1])
elif kind == "squares":
    m = A[2]
    n = 3 * (m // 4) + 1
    for k in range(m // 4):
        cycle([1, 3 * k + 2, 3 * k + 3, 3 * k + 4])
elif kind == "long":
    m = A[2]
    n = m
    cycle(list(range(1, m + 1)))
elif kind == "broken":
    m = A[2]
    n = m // 2 + 3
    for leaf in range(2, m // 2):
        cycle([1, leaf])
    cycle([n - 1, n])
else:  # two: two stalls joined by many lanes
    m = A[2]
    n = 2
    for k in range(m):
        lanes.append([1, 2, "G" if k % 2 == 0 else "S"])
perm_ids = list(range(1, n + 1))
rng.shuffle(perm_ids)
rng.shuffle(lanes)
print(n, len(lanes))
for a, b, c in lanes:
    if rng.random() < 0.5:
        a, b = b, a
    print(perm_ids[a - 1], perm_ids[b - 1], c)
