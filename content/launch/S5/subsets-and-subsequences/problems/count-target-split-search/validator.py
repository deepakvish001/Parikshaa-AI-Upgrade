import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 40:
    fail(f"n = {n} is outside 1..40")
if not -4 * 10**10 <= k <= 4 * 10**10:
    fail(f"k = {k} is outside -4*10^10..4*10^10")
vals = lines[1].split()
if len(vals) != n:
    fail(f"line 2: expected {n} values, got {len(vals)}")
for v in vals:
    if not -10**9 <= int(v) <= 10**9:
        fail(f"value {v} is outside -10^9..10^9")
