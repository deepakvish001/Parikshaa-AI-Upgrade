import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import sys
sys.setrecursionlimit(10000)
kind, n = A[1], A[2]
number = [0] * 676
parts = {}
out = []
def name(i):
    return chr(65 + i % 26) + str(i // 26 + 1)
def fine():
    memo = {}
    def value(i):
        if i not in parts:
            return number[i]
        if i in memo:
            if memo[i] is None:
                raise ValueError
            return memo[i]
        memo[i] = None
        total = 0
        for j, t in parts[i].items():
            total += t * value(j)
        if abs(total) > 10**12:
            raise ValueError
        memo[i] = total
        return total
    try:
        for i in parts:
            value(i)
    except ValueError:
        return False
    return True
def put(i, v):
    old = parts.pop(i, None)
    before, number[i] = number[i], v
    if not fine():
        number[i] = before
        if old is not None:
            parts[i] = old
        return
    out.append(f"set {name(i)} {v}")
def add(i, refs):
    count = {}
    for first, last in refs:
        for row in range(first // 26, last // 26 + 1):
            for col in range(first % 26, last % 26 + 1):
                count[row * 26 + col] = count.get(row * 26 + col, 0) + 1
    old = parts.get(i)
    parts[i] = count
    if not fine():
        del parts[i]
        if old is not None:
            parts[i] = old
        return
    words = [name(a) if a == b else name(a) + ":" + name(b) for a, b in refs]
    out.append(f"sum {name(i)} {len(words)} {' '.join(words)}")
def get(i):
    out.append(f"get {name(i)}")
if kind in ("mix", "cells", "ranges", "rewrite", "zeros"):
    high, wide = rng.randint(1, 3), rng.randint(2, 4)
    spots = [r * 26 + c for r in range(high) for c in range(wide)]
    def rect():
        a, b = rng.choice(spots), rng.choice(spots)
        if kind == "cells" or rng.random() < 0.5:
            return (a, a)
        top, bottom = sorted((a // 26, b // 26))
        left, right = sorted((a % 26, b % 26))
        return (top * 26 + left, bottom * 26 + right)
    weights = (5, 2, 4) if kind == "rewrite" else (3, 4, 4)
    while len(out) < n - 1:
        what = rng.choices(("set", "sum", "get"), weights)[0]
        if what == "set":
            put(rng.choice(spots), rng.choice((0, 0, 1)) if kind == "zeros" else rng.randint(-9, 9))
        elif what == "sum":
            add(rng.choice(spots), [rect() for _ in range(rng.randint(1, 3))])
        else:
            get(rng.choice(spots))
    get(rng.choice(spots))
elif kind == "large":
    order = rng.sample(range(676), 676)
    used = order[:120]
    for i in used[:60]:
        put(i, rng.randint(-10**6, 10**6))
    while len(out) < n - 1:
        what = rng.random()
        if what < 0.35:
            a, b = rng.choice(used), rng.choice(used)
            refs = [(a, a), (b, b)]
            if rng.random() < 0.2:
                top = rng.randrange(20)
                left = rng.randrange(20)
                refs.append((top * 26 + left, (top + 5) * 26 + left + 5))
            add(rng.choice(used), refs)
        elif what < 0.55:
            put(rng.choice(used), rng.randint(-10**6, 10**6))
        else:
            get(rng.choice(used))
    get(used[-1])
elif kind in ("fib", "zerofib"):
    length = 55 if kind == "fib" else 300
    start = 1 if kind == "fib" else 0
    put(0, start)
    put(1, start)
    for i in range(2, length):
        add(i, [(i - 1, i - 1), (i - 2, i - 2)])
    while len(out) < n - 1:
        get(length - 1 - rng.randrange(3))
    get(length - 1)
elif kind == "double":
    put(0, 1)
    for i in range(1, 39):
        add(i, [(i - 1, i - 1), (i - 1, i - 1)])
    get(38)
    for v in (0, 1, -1):
        put(0, v)
        get(38)
        get(20)
elif kind == "line":
    put(0, 7)
    for i in range(1, n - 60):
        add(i, [(i - 1, i - 1)])
    last = n - 61
    v = 7
    while len(out) < n - 1:
        get(last)
        v += 1
        put(0, v)
    get(last)
elif kind == "dense":
    for i in rng.sample(range(0, 260), 40):
        put(i, rng.randint(1, 9))
    chain = list(range(520, 520 + 120))
    add(chain[0], [(0, 519)])
    for before, i in zip(chain, chain[1:]):
        add(i, [(0, 519), (before, before)])
    while len(out) < n - 1:
        put(rng.randrange(260), rng.randint(-9, 9))
        get(chain[-1])
    get(chain[-1])
else:
    put(0, 10**6)
    add(1, [(0, 0), (0, 0)])
    add(2, [(0, 1)])
    get(2)
    put(1, 5)
    get(2)
    put(0, -10**6)
    get(1)
    get(2)
    add(1, [(0, 0)])
    get(2)
    for i in range(3, 60):
        add(i, [(0, i - 1)]) if i < 20 else add(i, [(i - 1, i - 1), (0, 0)])
    while len(out) < n - 1:
        put(rng.randrange(3), rng.randint(-99, 99))
        get(rng.randrange(60))
    get(59)
del out[n:]
if not any(line.startswith("get") for line in out):
    get(0)
print(len(out))
print("\n".join(out))
