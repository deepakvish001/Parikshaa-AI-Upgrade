import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
w = lines[1].split()
h = lines[2].split()
if len(w) != n or len(h) != n:
    fail(f"expected {n} widths and {n} heights")
for v in w:
    if not 1 <= int(v) <= 10**4:
        fail(f"width {v} is outside 1..10^4")
for v in h:
    if not 1 <= int(v) <= 10**9:
        fail(f"height {v} is outside 1..10^9")
