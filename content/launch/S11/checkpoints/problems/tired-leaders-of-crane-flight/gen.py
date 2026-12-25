import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind, top = A[1], A[2], A[3], A[4]
if kind == "random":
    s = arr(n, 1, top)
elif kind == "equal":
    s = [rng.randint(max(1, top // 2), top)] * n
elif kind == "up":
    s = sorted(arr(n, 1, top))
elif kind == "down":
    s = sorted(arr(n, 1, top), reverse=True)
elif kind == "two":
    s = [rng.choice([1, top]) for _ in range(n)]
elif kind == "one_strong":
    s = [1] * n
    s[rng.randrange(n)] = top
elif kind == "full":
    s = [top] * n
else:
    s = [rng.randint(max(1, top - 2), top) for _ in range(n)]
total = sum(v * (v + 1) // 2 for v in s)
turns = []
clock = 0
line = list(s)
r = 1
ends = []
while len(ends) < 200 and any(v >= r for v in s):
    for v in s:
        if v >= r:
            clock += v - r + 1
            ends.append(clock)
            if len(ends) >= 200:
                break
    r += 1
t = []
for _ in range(q):
    c = rng.random()
    if c < 0.25:
        t.append(max(1, rng.choice(ends) + rng.randint(0, 1)))
    elif c < 0.35:
        t.append(max(1, total + rng.randint(-2, 2)))
    elif c < 0.45:
        k = rng.randint(1, max(s))
        whole = sum(k * v - k * (k - 1) // 2 if v > k else v * (v + 1) // 2 for v in s) if n <= 2000 or rng.random() < 0.002 else total
        t.append(max(1, whole + rng.randint(0, 1)))
    elif c < 0.5:
        t.append(rng.randint(1, 3 * n + 3))
    else:
        t.append(rng.randint(1, total + 3))
print(n, q)
print(*s)
print(*t)
