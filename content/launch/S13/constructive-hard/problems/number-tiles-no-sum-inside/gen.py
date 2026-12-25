import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import heapq
n, k, kind, top = A[1], A[2], A[3], A[4]


def products(primes):
    heap, seen, got = [1], {1}, []
    while heap and len(got) < n:
        v = heapq.heappop(heap)
        got.append(v)
        for q in primes:
            if v * q <= top and v * q not in seen:
                seen.add(v * q)
                heapq.heappush(heap, v * q)
    return got


if kind == "random":
    t = rng.sample(range(1, top + 1), n)
elif kind == "line":
    t = list(range(1, n + 1))
elif kind == "powers":
    t = products([2])
elif kind == "p23":
    t = products([2, 3])
elif kind == "p235":
    t = products([2, 3, 5])
elif kind == "p2357":
    t = products([2, 3, 5, 7])
elif kind == "p13":
    t = products([2, 3, 5, 7, 11, 13])
elif kind == "box" or kind == "box3":
    t = [1]
    for q, c in ([(2, 10), (3, 6), (5, 4), (7, 3)] if kind == "box" else [(2, 9), (3, 6), (5, 4), (7, 3), (11, 2)]):
        t = [v * q**i for v in t for i in range(c)]
    t = sorted(v for v in t if v <= top)[:n]
elif kind == "scales":
    t = set()
    s = 1
    while len(t) < n:
        t.update(s * i for i in range(1, max(4, n // 6) + 1) if s * i <= top)
        s = s * 12 if s * 12 <= top else rng.randint(2, 50)
    t = rng.sample(sorted(t), n)
t = [v for v in t if v <= top]
rng.shuffle(t)
print(len(t), k)
print(*t)
