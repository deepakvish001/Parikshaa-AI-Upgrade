import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "equal":
    h = [rng.randint(1, 70)] * n
elif kind == "max":
    h = [70] * n
elif kind == "two":
    a, b = rng.sample(range(1, 71), 2)
    h = [rng.choice([a, b]) for _ in range(n)]
elif kind == "distinct":
    h = rng.sample(range(1, max(n, 9) + 1), n)
elif kind == "onetall":
    h = [1] * (n - 1) + [70]
    rng.shuffle(h)
elif kind == "high":
    h = arr(n, 50, 70)
else:
    h = arr(n, 1, rng.choice([3, 8, 70]))
s = sorted(h)
best = 0
low, high = 0, len(s) - 1
line = []
big = sorted(h, reverse=True)
# the largest total: put the tall panels next to each other
best = sum(big[1:])
worst_line = []
i, j = 0, len(s) - 1
while i <= j:
    worst_line.append(s[i])
    i += 1
    if i <= j:
        worst_line.append(s[j])
        j -= 1
least = sum(min(a, b) for a, b in zip(worst_line, worst_line[1:]))
where = A[3] if len(A) > 3 else rng.choice(["mid", "mid", "mid", "least", "best", "over", "zero"])
if where == "least":
    K = least + 1
elif where == "best":
    K = best
elif where == "over":
    K = best + 1
elif where == "zero":
    K = 0
else:
    K = rng.randint(least, max(least, best))
print(n, min(K, 5000))
print(*h)
