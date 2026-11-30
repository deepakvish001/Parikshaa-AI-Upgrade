import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 3:
    fail("line 1: expected n lo hi")
n, lo, hi = map(int, head)
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not -10**9 <= lo <= hi <= 10**9:
    fail(f"need -10^9 <= lo <= hi <= 10^9, got lo = {lo}, hi = {hi}")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} numbers separated by single spaces, got {len(parts)}")
for p in parts:
    v = int(p)
    if not -10**9 <= v <= 10**9:
        fail(f"line 2: {v} is outside -10^9..10^9")
