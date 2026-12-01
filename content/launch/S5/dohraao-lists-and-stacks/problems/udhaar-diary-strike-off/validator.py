import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 1:
    fail("line 1: expected n")
n = int(first[0])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
a = lines[1].split()
if len(a) != n:
    fail(f"line 2: expected {n} amounts, got {len(a)}")
for i, w in enumerate(a):
    v = int(w)
    if v == 0 or not -10**5 <= v <= 10**5:
        fail(f"amount {i + 1} = {v} must be non-zero and within -10^5..10^5")
