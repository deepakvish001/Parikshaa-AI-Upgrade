import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..10^5")
s = list(map(int, lines[1].split()))
if len(s) != n:
    fail(f"expected {n} values, got {len(s)}")
if any(not 1 <= x <= 1000000 for x in s):
    fail("a stamina value is outside 1..10^6")
