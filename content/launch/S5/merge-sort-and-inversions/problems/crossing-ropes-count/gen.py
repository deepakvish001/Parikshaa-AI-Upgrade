# Args: seed n q span [perm] [qmode]. Prints one test: a permutation p of 1..n and q swaps.
# perm:  random (default), sorted (no crossing), reversed (every pair crosses), nearly (sorted with a few
#        random swaps), nearrev (reversed with a few random swaps).
# qmode: random (default: |x - y| up to span), far (|x - y| close to span), same (about a third of the
#        queries have x = y), adjacent (|x - y| = 1), mixed (x > y half of the time, a few x = y),
#        repeat (the same three pairs again and again, in both directions: each swap must really be applied).
# The sum of |x - y| over all queries is kept at most 10^7 (span is cut down to 10^7 // q if needed).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, span = int(args[0]), int(args[1]), int(args[2]), int(args[3])
perm = args[4] if len(args) > 4 else "random"
qmode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
LIMIT = 10**7

p = list(range(1, n + 1))
if perm in ("reversed", "nearrev"):
    p.reverse()
if perm == "random":
    rng.shuffle(p)
if perm in ("nearly", "nearrev"):
    for _ in range(max(1, n // 100)):
        i, j = rng.randrange(n), rng.randrange(n)
        p[i], p[j] = p[j], p[i]

span = max(0, min(span, n - 1, LIMIT // q))
lines = [f"{n} {q}", " ".join(map(str, p))]
total = 0
repeats = []
if qmode == "repeat":
    for _ in range(3):
        d = rng.randint(span - span // 10, span)
        x = rng.randint(1, n - d)
        repeats.append((x, x + d))
for _ in range(q):
    if repeats:
        x, y = rng.choice(repeats)
        total += y - x
        lines.append(f"{x} {y}" if rng.random() < 0.5 else f"{y} {x}")
        continue
    if qmode == "adjacent" and n > 1:
        d = 1
    elif qmode == "far":
        d = rng.randint(max(0, span - span // 10), span)
    elif qmode == "same" and rng.random() < 0.34:
        d = 0
    else:
        d = rng.randint(0, span)
    x = rng.randint(1, n - d)
    y = x + d
    if qmode in ("mixed", "same") and rng.random() < 0.5:
        x, y = y, x
    total += d
    lines.append(f"{x} {y}")
assert total <= LIMIT
print("\n".join(lines))
