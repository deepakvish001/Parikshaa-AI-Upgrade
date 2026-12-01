import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
at = 1
total = 0
for b in range(t):
    if at >= len(lines):
        fail(f"board {b + 1}: missing n q")
    parts = lines[at].split()
    at += 1
    if len(parts) != 2:
        fail(f"board {b + 1}: expected n q")
    n, q = map(int, parts)
    if n < 0 or q < 1 or n + q > 2000:
        fail(f"board {b + 1}: need 0 <= n, 1 <= q, n + q <= 2000")
    total += n + q
    if at + n + q > len(lines):
        fail(f"board {b + 1}: expected {n + q} runner lines")
    bibs = set()
    prev = 0
    for k in range(n + q):
        p = lines[at + k].split()
        if len(p) != 2:
            fail(f"board {b + 1}, runner line {k + 1}: expected bib time")
        bib, tm = int(p[0]), int(p[1])
        if not 1 <= bib <= 10**6:
            fail(f"board {b + 1}: bib {bib} is outside 1..10^6")
        if bib in bibs:
            fail(f"board {b + 1}: bib {bib} appears twice")
        bibs.add(bib)
        if not 1000 <= tm <= 3000:
            fail(f"board {b + 1}: time {tm} is outside 1000..3000")
        if k < n:
            if tm < prev:
                fail(f"board {b + 1}: the board is not sorted by time at line {k + 1}")
            prev = tm
    at += n + q
if at != len(lines):
    fail("extra lines after the last board")
if total > 2000:
    fail(f"the sum of n + q is {total} > 2000")
