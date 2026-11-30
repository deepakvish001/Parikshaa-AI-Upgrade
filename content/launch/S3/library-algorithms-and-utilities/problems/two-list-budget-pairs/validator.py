import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")


def ints(i, count, lo, hi, what):
    parts = lines[i].split()
    if len(parts) != count:
        fail(f"line {i + 1}: expected {count} numbers, got {len(parts)}")
    vals = []
    for s in parts:
        try:
            v = int(s)
        except ValueError:
            fail(f"line {i + 1}: {s!r} is not an integer")
        if not lo <= v <= hi:
            fail(f"line {i + 1}: {what} {v} is outside {lo}..{hi}")
        vals.append(v)
    return vals


head = lines[0].split()
if len(head) != 3:
    fail(f"line 1: expected 3 numbers, got {len(head)}")
try:
    n, m, q = map(int, head)
except ValueError:
    fail("line 1: n, m and q must be integers")
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if not 1 <= q <= 20:
    fail(f"q = {q} is outside 1..20")
ints(1, n, 1, 2 * 10**9, "venue cost")
ints(2, m, 1, 2 * 10**9, "caterer cost")
ints(3, q, 1, 4 * 10**9, "budget")
