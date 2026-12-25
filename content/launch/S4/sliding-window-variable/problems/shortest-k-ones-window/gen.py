# Args: seed n k mode x. Prints one test: "n k", then the lamp string s of n characters 0/1.
# mode (x is the extra number each mode uses):
#   rand   - each lamp is lit with chance x percent
#   count  - exactly x lit lamps at random places (x < k gives NONE)
#   spread - exactly x lit lamps spread evenly from the first to the last lamp
#            (with x = k the answer is the whole string)
#   gapmix - the gaps between lit lamps are random values from 0..x: many shortest stretches
#            of equal length but different text
#   rounds - the gaps repeat in shuffled rounds of the same k - 1 values (x = largest gap):
#            many shortest stretches with the same length and different order
#   ones   - every lamp is lit
#   zeros  - no lamp is lit (NONE)
# A slow solution that walks from every start to the end runs about n^2 / 2 steps on
# "count" with x = k and on any test with fewer than k lit lamps.
#   late   - long gaps everywhere, then near the end one tight group of k lit lamps and, after it,
#            a second tight group whose pattern is smaller: stopping early or keeping the first is wrong

import random
import sys

args = sys.stdin.readline().split()
seed, n, k, mode = int(args[0]), int(args[1]), int(args[2]), args[3]
x = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)


def from_gaps(gaps):
    out = []
    lead = rng.randint(0, 3)
    out.append("0" * lead)
    for g in gaps:
        out.append("1")
        out.append("0" * g)
    t = "".join(out)
    if len(t) < n:
        t += "0" * (n - len(t))
    return t[:n]


if mode == "rand":
    s = "".join("1" if rng.randrange(100) < x else "0" for _ in range(n))
elif mode == "count":
    c = min(x, n)
    pos = set(rng.sample(range(n), c))
    s = "".join("1" if i in pos else "0" for i in range(n))
elif mode == "spread":
    c = min(x, n)
    pos = {0, n - 1} if c >= 2 else {0}
    if c >= 2:
        for j in range(c):
            pos.add(j * (n - 1) // (c - 1))
    s = "".join("1" if i in pos else "0" for i in range(n))
elif mode == "gapmix":
    gaps = [rng.randint(0, x) for _ in range(n)]
    s = from_gaps(gaps)
elif mode == "rounds":
    base = [rng.randint(0, x) for _ in range(max(1, k - 1))]
    gaps = []
    while len(gaps) < n:
        r = base[:]
        rng.shuffle(r)
        gaps += r
    s = from_gaps(gaps)
elif mode == "ones":
    s = "1" * n
elif mode == "zeros":
    s = "0" * n
elif mode == "late":
    a = "1" + "1" * (k - 2) + "001" if k >= 2 else "1"
    b = "1001" + "1" * (k - 2) if k >= 2 else "1"
    tail = a + "0" * 500 + b + "0" * 7
    head = []
    while len(head) < n - len(tail) - 500:
        head += "1" + "0" * rng.randint(200, 400)
    head = "".join(head)[: n - len(tail) - 500]
    s = head + "0" * 500 + tail
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n{s}\n")
