import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, big, kind = A[1], A[2], A[3], A[4]
s, t = rng.randint(1, n), rng.randint(1, n)
companies = []
# Args: seed n m big kind   (m and big are used by mix only)
# kind: mix (random companies) | huge (one company with very long lists)
#       chain (two long one-way lines that join) | sum (smallest total is not the smallest larger count)
#       tie (very many islands tie) | nomeet (only riding backwards would let them meet)
#       stay (one friend cannot move, the other comes over)
if kind in ("chain", "sum", "tie", "nomeet", "stay"):
    order = rng.sample(range(1, n + 1), n)

    def line(path):
        for u, v in zip(path, path[1:]):
            companies.append(([u], [v]))

    if kind == "chain":
        a, b = rng.randint(2000, 3000), rng.randint(3500, 4500)
        meet = order[0]
        left, right = order[1 : a + 1], order[a + 1 : a + b + 1]
        line(left + [meet])
        line(right + [meet])
        s, t = left[0], right[0]
    elif kind == "sum":
        d = rng.randint(200, 2000)
        s, t, meet = order[0], order[1], order[2]
        left, right = order[3 : 3 + d], order[3 + d : 3 + 2 * d]
        line([s] + left + [meet])
        line([t] + right + [meet])
        back = order[3 + 2 * d : 3 + 4 * d - 2]
        line([t] + back + [s])
    elif kind == "tie":
        s, t = order[0], order[1]
        shared = order[2 : rng.randint(20000, 25000)]
        half = len(shared)
        companies.append(([s], rng.sample(shared, half)))
        companies.append(([t], rng.sample(shared, half)))
    elif kind == "nomeet":
        s, t = order[0], order[1]
        left, right = order[2:2000], order[2000:4000]
        line([s] + left)
        line([t] + right)
        companies.append((order[4000:4010], [s, t, left[-1], right[-1]]))
    else:
        d = rng.randint(3000, 8000)
        s, t = order[0], order[d]
        line(order[: d + 1])
        if rng.randint(0, 1):
            s, t = t, s
    rng.shuffle(companies)
elif kind == "huge":
    half = min(n, 29990)
    order = rng.sample(range(1, n + 1), n)
    companies.append((order[:half], order[:half]))
    s, t = order[0], order[1]
else:
    left = 60000
    for _ in range(m):
        p = rng.randint(1, min(big, n))
        q = rng.randint(1, min(big, n))
        if p + q > left:
            break
        left -= p + q
        companies.append((rng.sample(range(1, n + 1), p), rng.sample(range(1, n + 1), q)))
print(n, len(companies), s, t)
for ups, downs in companies:
    print(len(ups), len(downs))
    print(*ups)
    print(*downs)
