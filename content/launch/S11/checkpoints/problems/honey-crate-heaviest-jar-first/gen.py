import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q = A[1], A[2]
ev = []
shelf = []
def add(w):
    ev.append((1, w))
    shelf.append(w)
def drop():
    i = rng.randrange(len(shelf))
    shelf[i], shelf[-1] = shelf[-1], shelf[i]
    ev.append((2, shelf.pop()))
def ask(c):
    ev.append((3, max(1, min(c, 10**10))))
if kind in ("small", "equal", "twos", "churn"):
    top = {"small": 12, "equal": 2, "twos": 16, "churn": 7}[kind]
    for i in range(q - 1):
        r = rng.random()
        if r < (0.55 if kind != "churn" else 0.4) or not shelf:
            add(rng.choice([1, 2, 4, 8, 16]) if kind == "twos" else rng.randint(1, top))
        elif r < (0.65 if kind != "churn" else 0.75):
            drop()
        else:
            ask(rng.randint(1, max(2, sum(shelf) + 3)))
    ask(rng.randint(1, sum(shelf) + 1))
elif kind == "random":
    for i in range(q - 1):
        r = rng.random()
        if r < 0.5 or not shelf:
            add(rng.randint(1, 100000))
        elif r < 0.6:
            drop()
        else:
            ask(rng.choice([rng.randint(1, 10**5), rng.randint(1, 10**8), rng.randint(1, 10**10)]))
    ask(10**10)
elif kind == "distinct":
    n = q // 2
    for w in range(100000 - n + 1, 100001):
        add(w)
    total = sum(shelf)
    for i in range(q - n):
        ask(total - rng.randint(0, 100))
elif kind == "spread":
    n = q // 2
    for i in range(n):
        add(100000 - 2 * i)
    total = sum(shelf)
    for i in range(q - n):
        ask(rng.randint(total // 2, total))
elif kind == "halving":
    base = []
    w = 100000
    while w:
        base.append(w)
        w //= 2
    for i in range(q // 2):
        add(max(1, base[i % len(base)] - rng.randint(0, 2)))
    for i in range(q - q // 2):
        ask(rng.choice([199999, 150000, 299999, rng.randint(1, 10**6)]))
elif kind == "huge":
    for i in range(q // 2):
        add(100000)
    for i in range(q - q // 2):
        ask(rng.choice([10**10, 10**10 - 1, 2**32 + rng.randint(0, 10**6), 99999]))
elif kind == "small_first":
    for i in range(q // 2):
        add(rng.choice([1, 100000, 99999, 3]))
    for i in range(q - q // 2):
        ask(rng.randint(1, 10**10))
print(len(ev))
for a, b in ev:
    print(a, b)
