# Args: seed n m q hmode V [qmode]. Prints one test: "n m q", n rows of m heights, then q lines "c1 c2".
# Heights are always all different. They are the ranks 1..n*m of a score (shape + random tie-break), mapped to
# distinct values in 1..V (V >= n*m) in the same order.
# Size note: the stated limits are n * m <= 10^5, q <= 10^5 and heights up to 10^9. 10^5 heights of 10 digits plus
# 10^5 queries do not fit in 1 test under 900 KB, so the tests that reach n * m = 10^5 use V = n * m (at most 6
# digits) and fewer queries, the test that reaches q = 10^5 uses a small map, and the large tests for the slow idea
# use tall, thin maps (m = 1 or 2) with heights below 10^5.
# hmode (the shape of the map):
#   rand   - random heights
#   right  - heights grow to the right (plus noise): the walk goes right
#   left   - heights grow to the left
#   hill   - 1 hill in the middle of the map
#   bowl   - high at the left and right edges, low in the middle
#   waves  - column maxima go up and down along the columns: many hilltops
#   trap   - every odd column holds the tallest cells in the rows where an even column has its maximum,
#            so both neighbours of a probed column are often higher (the "left first" rule matters)
# qmode (which strips are asked):
#   rand   - random strips c1 <= c2
#   full   - the whole map, 1..m
#   one    - 1 column, c1 = c2
#   two    - 2 columns
#   wide   - strips at least half the map wide
#   inner  - strips that touch neither edge of the map, so there are columns just outside on both sides
#   ends   - strips that start at column 1 or end at column m
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = (int(x) for x in args[:4])
hmode = args[4] if len(args) > 4 else "rand"
V = int(args[5]) if len(args) > 5 else 10**9
qmode = args[6] if len(args) > 6 else "rand"
rng = random.Random(seed)
V = max(V, n * m)

score = {}
for r in range(n):
    for c in range(m):
        x = rng.random()
        if hmode == "rand":
            s = x
        elif hmode == "right":
            s = c + 0.9 * x
        elif hmode == "left":
            s = (m - c) + 0.9 * x
        elif hmode == "hill":
            s = -abs(c - m / 2) - abs(r - n / 2) + 2.5 * x
        elif hmode == "bowl":
            s = abs(c - m / 2) + 1.5 * x
        elif hmode == "waves":
            s = ((c * 7919) % 11) + 1.2 * x
        elif hmode == "trap":
            # even columns: low except 1 random strong cell; odd columns: high
            s = (2.0 if c % 2 else 0.0) + x
        else:
            raise SystemExit("unknown hmode " + hmode)
        score[(r, c)] = s
order = sorted(score, key=lambda k: score[k])
vals = sorted(rng.sample(range(1, V + 1), n * m)) if V > n * m else list(range(1, n * m + 1))
H = [[0] * m for _ in range(n)]
for i, key in enumerate(order):
    H[key[0]][key[1]] = vals[i]

lines = []
for _ in range(q):
    if qmode == "full":
        a, b = 1, m
    elif qmode == "one":
        a = rng.randint(1, m)
        b = a
    elif qmode == "two" and m >= 2:
        a = rng.randint(1, m - 1)
        b = a + 1
    elif qmode == "inner" and m >= 3:
        a, b = sorted((rng.randint(2, m - 1), rng.randint(2, m - 1)))
    elif qmode == "wide":
        w = rng.randint((m + 1) // 2, m)
        a = rng.randint(1, m - w + 1)
        b = a + w - 1
    elif qmode == "ends":
        w = rng.randint(1, m)
        a, b = (1, w) if rng.randint(0, 1) else (m - w + 1, m)
    else:
        a, b = sorted((rng.randint(1, m), rng.randint(1, m)))
    lines.append(f"{a} {b}")

sys.stdout.write(f"{n} {m} {q}\n" + "\n".join(" ".join(map(str, row)) for row in H) + "\n" + "\n".join(lines) + "\n")
