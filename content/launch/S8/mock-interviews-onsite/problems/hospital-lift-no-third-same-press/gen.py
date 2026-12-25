import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n kind. kind 0: random; 1: random with long jumps; 2: unreachable by parity;
# 3: (floor, last button) alone is too coarse a state; 4: long climb, one floor at a time;
# 5: long jumps over closed floors; 6: long way down, one floor at a time.
def fewest(n, s, t, u, d, closed, limit):
    seen, frontier, presses = {(s, 0, 0)}, [(s, 0, 0)], 0
    if s == t:
        return 0
    while frontier:
        presses += 1
        nxt = []
        for floor, last, run in frontier:
            for way, step in ((1, u), (2, -d)):
                to = floor + step
                r = run + 1 if way == last else 1
                if not 1 <= to <= n or to in closed or r > limit:
                    continue
                if to == t:
                    return presses
                key = (to, way, r) if limit == 2 else (to, way)
                if key not in seen:
                    seen.add(key)
                    nxt.append((to, way, r if limit == 2 else r))
        frontier = nxt
    return -1


def coarse(n, s, t, u, d, closed):
    # the almost-right search: visited is (floor, last button), the run length is forgotten
    seen, frontier, presses = set(), [(s, 0, 0)], 0
    while frontier:
        presses += 1
        nxt = []
        for floor, last, run in frontier:
            for way, step in ((1, u), (2, -d)):
                to = floor + step
                r = run + 1 if way == last else 1
                if not 1 <= to <= n or to in closed or r > 2:
                    continue
                if to == t:
                    return presses
                if (to, way) not in seen:
                    seen.add((to, way))
                    nxt.append((to, way, r))
        frontier = nxt
    return -1


n, kind = A[1], A[2]
if kind == 3:
    while True:
        s, t = rng.sample(range(1, n + 1), 2)
        u, d = rng.randint(1, n // 2), rng.randint(1, n // 2)
        others = [f for f in range(1, n + 1) if f != s and f != t]
        closed = rng.sample(others, rng.randint(0, n // 3))
        true = fewest(n, s, t, u, d, set(closed), 2)
        if true > 0 and coarse(n, s, t, u, d, set(closed)) != true:
            break
    print(n, s, t, u, d, len(closed))
    if closed:
        print(*closed)
elif kind == 4:
    print(n, 1, n, 1, 1, 0)
elif kind == 6:
    print(n, n, 1, 1, 1, 0)
elif kind == 5:
    step = rng.randint(3, 9)
    top = 1 + (n - 1) // (2 * step) * 2 * step
    closed = [f for f in range(2, n + 1) if (f - 1) % step]
    print(n, 1, top, 2 * step, step, len(closed))
    print(*closed)
elif kind == 2:
    print(n, 1, 2, 2, 2, 0)
else:
    s, t = rng.randint(1, n), rng.randint(1, n)
    if kind == 0:
        u, d = rng.randint(1, max(1, n // 3)), rng.randint(1, max(1, n // 3))
        m = rng.randint(0, n // 4)
    else:
        u, d = rng.randint(2, 40), rng.randint(2, 40)
        m = rng.randint(0, n // 50)
    others = [f for f in range(1, n + 1) if f != s and f != t]
    closed = rng.sample(others, min(m, len(others)))
    print(n, s, t, u, d, len(closed))
    if closed:
        print(*closed)
