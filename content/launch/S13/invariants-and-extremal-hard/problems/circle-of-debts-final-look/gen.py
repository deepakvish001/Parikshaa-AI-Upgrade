import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
goal = A[4] if len(A) > 4 else 1
if kind == "half":
    # first all high, then all low: the prefix sums go far up and come back
    h = n // 2
    a = [top] * h + [-top] * (n - h)
elif kind == "valley":
    h = n // 2
    a = [-top] * h + [top] * (n - h)
elif kind == "zigzag":
    a = [top if i % 2 else -top for i in range(n)]
elif kind == "zeros":
    a = [rng.choice([0, 0, 0, top, -top]) for _ in range(n)]
elif kind == "plus":
    a = [rng.randint(0, top) for _ in range(n)]
elif kind == "onebad":
    a = [rng.randint(0, 2) for _ in range(n)]
    a[rng.randint(0, n - 1)] = -top
else:
    a = arr(n, -top, top)
s = sum(a)
order = list(range(n))
if kind not in ("half", "valley"):
    rng.shuffle(order)
i = 0
if kind != "plus" or s < 1:
    # bring the sum to the goal
    while s != goal:
        j = order[i % n]
        i += 1
        if s < goal:
            d = min(goal - s, top - a[j])
        else:
            d = -min(s - goal, a[j] + top)
        a[j] += d
        s += d
print(n)
print(*a)
