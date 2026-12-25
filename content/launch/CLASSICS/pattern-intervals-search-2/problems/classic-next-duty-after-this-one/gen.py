import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**9 if n > 1000 else 3 * n + 3
starts = rng.sample(range(top + 1), n)
reach = max(1, (top // 4) if kind != "short" else top // (n + 1) * 3)
if kind == "zero":
    ends = list(starts)
elif kind == "late":
    m = max(starts)
    ends = [rng.randint(m + 1, max(m + 1, min(10**9, m + 100))) if m < 10**9 else m for s in starts]
elif kind == "chain":
    by = sorted(starts)
    nxt = {by[i]: by[i + 1] if i + 1 < n else by[i] for i in range(n)}
    ends = [nxt[s] for s in starts]
elif kind == "sorted":
    starts.sort()
    ends = [min(10**9, s + rng.randint(0, reach)) for s in starts]
elif kind == "reverse":
    starts.sort(reverse=True)
    ends = [min(10**9, s + rng.randint(0, reach)) for s in starts]
elif kind == "after":
    by = sorted(starts)
    nxt = {by[i]: by[i + 1] - 1 if i + 1 < n else by[i] for i in range(n)}
    ends = [max(s, nxt[s]) for s in starts]
else:
    ends = [min(10**9, s + rng.randint(0, reach)) for s in starts]
print(n)
for s, e in zip(starts, ends):
    print(s, e)
