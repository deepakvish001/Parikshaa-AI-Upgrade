import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
ev = []
def join(a, b):
    ev.append((1, a, b))
def leave(a):
    ev.append((2, a))
if kind == "random":
    share = rng.choice([0.1, 0.3, 0.5])
    for _ in range(q):
        if rng.random() < share:
            leave(rng.randint(1, n))
        else:
            join(rng.randint(1, n), rng.randint(1, n))
elif kind == "joinall":
    order = perm(n)
    for i in range(1, n):
        join(order[i], order[rng.randrange(i)])
    while len(ev) < q:
        leave(rng.randint(1, n))
        join(rng.randint(1, n), rng.randint(1, n))
elif kind == "newfirst":
    for i in range(2, n + 1):
        join(i, 1)
    while len(ev) < q:
        leave(rng.randint(1, n))
elif kind == "oldfirst":
    for i in range(2, n + 1):
        join(1, i)
    while len(ev) < q:
        x = rng.randint(1, n)
        leave(x)
        join(x % n + 1, x)
elif kind == "halves":
    for i in range(3, n + 1):
        join(i, 2 - i % 2)
    while len(ev) < q:
        join(1, 2)
        x = rng.randint(1, n)
        leave(x)
elif kind == "leavejoin":
    for i in range(2, n + 1):
        join(1, i)
    while len(ev) < q:
        x = rng.randint(1, n)
        y = x % n + 1
        leave(x)
        join(x, y)
elif kind == "arcs":
    for i in range(1, n):
        if i % 7:
            join(i, i + 1)
    while len(ev) < q:
        a = rng.randint(1, n)
        if rng.random() < 0.5:
            join(a, (a + rng.randint(1, 9)) % n + 1)
        else:
            leave(a)
elif kind == "ends":
    for _ in range(q):
        a = rng.choice([1, n, 1 + rng.randrange(min(3, n)), n - rng.randrange(min(3, n))])
        if rng.random() < 0.4:
            leave(a)
        else:
            join(a, rng.choice([1, n, 2 if n > 1 else 1]))
elif kind == "lonely":
    for _ in range(q):
        if rng.random() < 0.7:
            leave(rng.randint(1, n))
        else:
            a = rng.randint(1, n)
            join(a, a)
ev = ev[:q]
while len(ev) < q:
    leave(rng.randint(1, n))
print(n, len(ev))
for e in ev:
    print(*e)
