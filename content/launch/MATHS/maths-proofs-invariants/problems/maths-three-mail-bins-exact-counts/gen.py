import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, kind = A[1], A[2]


def split(s):
    p = rng.randint(0, s)
    q = rng.randint(0, s)
    p, q = min(p, q), max(p, q)
    return [p, q - p, s - q]


def walk(state, steps):
    state = list(state)
    for _ in range(steps):
        ok = [i for i in range(3) if state[(i + 1) % 3] and state[(i + 2) % 3]]
        if not ok:
            break
        i = rng.choice(ok)
        state = [state[j] + (2 if j == i else -1) for j in range(3)]
    return state


s = rng.randint(max(2, top // 2), top) if top < 1000 else top
start = split(s)
goal = split(s)
if kind == "walk":
    goal = walk(start, rng.randint(1, max(2, top)))
elif kind == "congruent":
    while (goal[0] - start[0] - goal[1] + start[1]) % 3 != 0:
        goal = split(s)
elif kind == "dead":
    start = [0, 0, 0]
    start[rng.randrange(3)] = s
    while (goal[0] - start[0] - goal[1] + start[1]) % 3 != 0 or goal == start:
        goal = split(s)
elif kind == "same":
    goal = list(start)
elif kind == "total":
    goal = split(s + 3 if s + 3 <= 100000 else s - 3)
elif kind == "off":
    while (goal[0] - start[0] - goal[1] + start[1]) % 3 == 0:
        goal = split(s)
elif kind in ("drain", "fill", "level", "near"):
    s = s - s % 3
    if kind == "drain":
        start = [s // 2, s - s // 2, 0]
        goal = [0, 0, s]
        while (goal[0] - start[0] - goal[1] + start[1]) % 3 != 0:
            start = [start[0] + 1, start[1] - 1, 0]
    elif kind == "fill":
        start = [s - 1, 1, 0]
        goal = [1, 0, s - 1]
        while (goal[0] - start[0] - goal[1] + start[1]) % 3 != 0:
            goal = [goal[0] + 1, goal[1], goal[2] - 1]
    elif kind == "level":
        start = [1, s - 1, 0]
        goal = [s // 3, s // 3, s // 3]
        while (goal[0] - start[0] - goal[1] + start[1]) % 3 != 0:
            start = [start[0] + 1, start[1] - 1, 0]
    else:
        start = [1, 1, s - 2]
        goal = [0, 0, s]
    i = rng.randrange(3)
    start = start[i:] + start[:i]
    goal = goal[i:] + goal[:i]
print(*(start + goal))
