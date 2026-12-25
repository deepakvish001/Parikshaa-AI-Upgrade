import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, kind, top, cap = A[1], A[2], A[3], A[4], A[5]
plan = []
rows = []


def add(a):
    plan.append(a)
    rows.append((1, a))


def drop(i):
    plan[i], plan[-1] = plan[-1], plan[i]
    rows.append((2, plan.pop()))


if kind == "chain":
    # one drum (k - 1 for small k) at every hour, then the earliest hour blinks: a plain counter carries all the way
    h = 0
    while len(rows) < q // 2 and h <= top:
        for _ in range(min(k - 1, 3)):
            add(h)
        h += 1
    while len(rows) < q:
        add(0)
        if len(rows) < q:
            drop(len(plan) - 1)
elif kind == "borrow":
    # a full power of k, then one drum less, again and again
    add(top)
    while len(rows) < q:
        a = rng.randint(0, max(0, top - 1))
        for _ in range(min(k, max(2, cap - 1))):
            if len(rows) < q:
                add(a)
        while len(plan) > 1 and len(rows) < q:
            drop(rng.randrange(len(plan)))
elif kind == "shrink":
    # many drums of one hour come, then all but one go away
    while len(rows) < q:
        a = rng.randint(max(0, top - 2), top)
        while len(plan) < cap and len(rows) < q:
            add(a)
        while len(plan) > 1 and len(rows) < q:
            drop(rng.randrange(len(plan)))
else:
    while len(rows) < q:
        if not plan or (len(plan) < cap and (len(plan) == 1 or rng.random() < 0.6)):
            if kind == "gap":
                a = rng.choice([0, top])
            elif kind == "same":
                a = top
            elif kind == "steps":
                a = max(0, top - len(plan))
            elif kind == "rise":
                a = min(top, len(rows))
            else:
                a = rng.randint(0, top)
            add(a)
        elif len(plan) > 1:
            drop(rng.randrange(len(plan)))
        else:
            break
print(k, len(rows))
for r in rows:
    print(*r)
