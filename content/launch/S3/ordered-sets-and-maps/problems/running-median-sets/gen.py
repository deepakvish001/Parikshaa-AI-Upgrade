# Args: seed q mode [k]. Prints one test. Every remove names a value that is in the book, and
# the last line is always a median, so every test has at least 1.
# Modes:
#   random  - adds, removes and medians mixed; values from -k..k (default 10^9)
#   dup     - values from a few numbers only (k of them, default 3): many equal copies, which
#             breaks erase(x) that removes every copy, and a TreeSet that keeps 1 copy
#   big     - values within k of -2*10^9 or 2*10^9 (default 1000)
#   churn   - the book grows to about q/3 values, then removes win: the halves must be
#             rebalanced after removes
#   ladder  - adds in increasing order (k = 1) or decreasing order (k = -1), a median after each
#   fill    - q/2 adds of values from -k..k, then only medians: sorting on every median is slow
#   drain   - the book fills up, then every value is removed again, with a median after each
#             remove, down to EMPTY
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
k = int(args[3]) if len(args) > 3 else None
rng = random.Random(seed)
L = 2 * 10**9
bag = []
lines = []


def add(x):
    bag.append(x)
    lines.append(f"add {x}")


def remove_random():
    i = rng.randrange(len(bag))
    bag[i], bag[-1] = bag[-1], bag[i]
    lines.append(f"remove {bag.pop()}")


if mode == "dup":
    k = k or 3
    pool = rng.sample(range(-50, 51), k)
    pick = lambda: rng.choice(pool)
elif mode == "big":
    k = k or 1000
    pick = lambda: rng.choice((-1, 1)) * (L - rng.randint(0, k))
else:
    k = k if k is not None else 10**9
    pick = lambda: rng.randint(-abs(k), abs(k))

body = q - 1
if mode == "ladder":
    step = 1 if (k or 1) > 0 else -1
    x = -L // 2 if step > 0 else L // 2
    while len(lines) < body:
        add(x)
        x += step * rng.randint(1, 1000)
        if len(lines) < body:
            lines.append("median")
elif mode == "fill":
    for _ in range(body // 2):
        add(pick())
    while len(lines) < body:
        lines.append("median")
elif mode == "drain":
    half = body // 3
    for _ in range(half):
        add(pick())
    while len(lines) < body:
        if bag and rng.random() < 0.97:
            remove_random()
        else:
            add(pick())
        if len(lines) < body:
            lines.append("median")
else:
    for t in range(body):
        if mode == "churn":
            p_add = 0.75 if t < body // 3 else 0.3
        else:
            p_add = 0.45
        r = rng.random()
        if not bag or r < p_add:
            add(pick())
        elif r < p_add + 0.3:
            remove_random()
        else:
            lines.append("median")
lines.append("median")
print(q)
print("\n".join(lines))
