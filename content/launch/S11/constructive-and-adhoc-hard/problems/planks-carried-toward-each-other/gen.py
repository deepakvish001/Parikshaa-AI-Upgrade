import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def counts(n, places):
    c = [0] * n
    for p in places:
        c[p] += 1
    return c


def squeeze(places, times):
    # apply real moves, so the pair is reachable
    row = sorted(places)
    for _ in range(times):
        i, j = rng.randrange(len(row)), rng.randrange(len(row))
        if row[i] < row[j]:
            row[i] += 1
            row[j] -= 1
    return row


if kind == "small":
    for _ in range(A[2]):
        n = rng.randint(1, A[3])
        k = rng.randint(1, A[4])
        start = [rng.randrange(n) for _ in range(k)]
        how = rng.choice(["moves", "moves", "moves", "any", "samesum", "apart", "short"])
        goal = squeeze(start, rng.randint(0, 12))
        if how == "any":
            goal = [rng.randrange(n) for _ in range(k)]
        elif how == "samesum":
            goal = [rng.randrange(n) for _ in range(k)]
            for _ in range(200):
                if sum(goal) == sum(start):
                    break
                goal = [rng.randrange(n) for _ in range(k)]
        elif how == "apart":
            start, goal = goal, start
        elif how == "short":
            goal = goal[:-1]
        cases.append((n, counts(n, start), counts(n, goal)))
elif kind == "halves":
    # k planks at each end meet in the middle
    n, k = A[2], A[3]
    start = [0] * k + [n - 1] * k
    goal = [(n - 1) // 2] * k + [n - 1 - (n - 1) // 2] * k
    cases.append((n, counts(n, start), counts(n, goal)))
elif kind == "outward":
    n, k = A[2], A[3]
    start = [0] * k + [n - 1] * k
    goal = [(n - 1) // 2] * k + [n - 1 - (n - 1) // 2] * k
    cases.append((n, counts(n, goal), counts(n, start)))
elif kind == "spread":
    # random places, then the goal is each pair of planks brought closer
    n, k = A[2], A[3]
    start = sorted(rng.randrange(n) for _ in range(k))
    goal = start[:]
    for i in range(k // 2):
        d = rng.randint(0, (goal[k - 1 - i] - goal[i]) // 2)
        goal[i] += d
        goal[k - 1 - i] -= d
    cases.append((n, counts(n, start), counts(n, goal)))
elif kind == "dip":
    # same totals, but the running sum drops below zero in the middle
    n, k = A[2], A[3]
    start = [0] * k + [n // 2] * (2 * k) + [n - 1] * k
    goal = [0] * k + [n // 2 - 5] * k + [n // 2 + 5] * k + [n - 1] * k
    start[0] += 5
    goal[0] += 5
    start = [0] * k + [n // 2 - 7] * k + [n // 2 + 7] * k + [n - 1] * k
    goal = [7] * k + [n // 2 - 14] * k + [n // 2 + 14] * k + [n - 8] * k
    cases.append((n, counts(n, start), counts(n, goal)))
elif kind == "wrongsum":
    n, k = A[2], A[3]
    start = [rng.randrange(n - 1) for _ in range(k)]
    goal = start[:]
    goal[0] += 1
    cases.append((n, counts(n, start), counts(n, goal)))
elif kind == "many":
    left = 40000
    while left > 0 and len(cases) < 1000:
        n = min(left, rng.randint(1, A[2]))
        left -= n
        k = rng.randint(1, min(n, 40))
        start = [rng.randrange(n) for _ in range(k)]
        cases.append((n, counts(n, start), counts(n, squeeze(start, 60))))
print(len(cases))
for n, c, e in cases:
    print(n)
    print(*c)
    print(*e)
