# Args: seed m maxc mode. Prints one test: "m", then m token values 1 = c[1] < ... < c[m] <= maxc.
# Modes:
#   random    - 1 plus m - 1 distinct values from 2..maxc
#   chain     - every value is a multiple of the one before (the rule is always optimal: -1)
#   beyondtop - random sets, tried until the first failing amount is larger than c[m]
#               (kills a search that stops at the largest token)
#   notdouble - random sets, tried until the first failing amount is not 2 * some token
#               (kills a search that only tries 2 copies of a token)
#   far       - among 400 random sets, the one whose first failing amount is the largest
# m is the number of values asked for; chain may give fewer when maxc is small.
import random
import sys


def first_fail(c):
    m = len(c)
    limit = c[m - 2] + c[m - 1] if m >= 2 else 1
    best, greedy, top = [0] * limit, [0] * limit, 0
    for x in range(1, limit):
        while top + 1 < m and c[top + 1] <= x:
            top += 1
        greedy[x] = 1 + greedy[x - c[top]]
        best[x] = 1 + min(best[x - v] for v in c[:top + 1])
        if greedy[x] > best[x]:
            return x
    return -1


def doubles_answer(c):
    for v in c:
        x = 2 * v
        left, used = x, 0
        for t in reversed(c):
            used += left // t
            left %= t
        best = [0] * (x + 1)
        for y in range(1, x + 1):
            best[y] = 1 + min(best[y - t] for t in c if t <= y)
        if used > best[x]:
            return x
    return -1


args = sys.stdin.readline().split()
seed, m, maxc = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def rand_set():
    return [1] + sorted(rng.sample(range(2, maxc + 1), m - 1))


if mode == "chain":
    c = [1]
    while len(c) < m and c[-1] * 2 <= maxc:
        c.append(c[-1] * rng.randint(2, max(2, min(5, maxc // c[-1]))))
elif mode == "beyondtop":
    while True:
        c = rand_set()
        if first_fail(c) > c[-1]:
            break
elif mode == "notdouble":
    while True:
        c = rand_set()
        a = first_fail(c)
        if a != -1 and doubles_answer(c) != a:
            break
elif mode == "far":
    c = max((rand_set() for _ in range(400)), key=lambda s: first_fail(s))
else:
    c = rand_set()
print(len(c))
print(" ".join(map(str, c)))
