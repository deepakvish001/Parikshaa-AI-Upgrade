import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, tmode = A[1], A[2], A[3], A[4]
small = n <= 50
top_len = 9 if small else 10**6
top_cap = 8 if small else 10**9
lanes = []
chain = n - 1 if kind in ("path", "star", "tree", "trap", "weakback") else min(n - 1, m)
for i in range(2, n + 1):
    if len(lanes) >= min(chain, m):
        break
    if kind in ("path", "trap", "weakback"):
        p = i - 1
    elif kind == "star":
        p = 1
    else:
        p = rng.randint(1, i - 1)
    length = top_len if kind == "path" else rng.randint(1, top_len)
    cap = rng.randint(1, top_cap)
    if kind == "trap":
        cap = rng.randint(top_cap // 2, top_cap)
    if kind == "weakback":
        length = top_len
        cap = top_cap - rng.randint(0, 2)
    lanes.append((p, i, length, cap))
while len(lanes) < m:
    u, v = rng.sample(range(1, n + 1), 2)
    length = rng.randint(1, top_len)
    cap = rng.randint(1, top_cap)
    if kind == "weakback":
        u, v = 1, rng.randint(2, n)
        length = 1
        cap = 1
    lanes.append((u, v, length, cap))
s = n - 1 if kind in ("path", "trap", "weakback") else rng.randint(1, n - 1)
shops = rng.sample(range(2, n + 1), s)
k = rng.randint(1, s)
if tmode in ("all", "huge"):
    k = s
if tmode == "huge":
    T = 10**15
elif tmode == "tiny":
    T = rng.randint(1, top_len)
elif tmode == "all":
    T = rng.randint(1, max(1, 3 * top_len * s * (n // 4 + 1)))
    if kind == "path":
        T = top_len * s * (s + 1)
    if kind == "weakback":
        T = top_len * s * s
else:
    T = rng.randint(1, max(1, 2 * top_len * k * (3 if not small else 2)))
print(n, len(lanes), s, k, min(T, 10**15))
print(*shops)
for lane in lanes:
    print(*lane)
