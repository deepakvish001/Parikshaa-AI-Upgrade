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
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
u = lines[1].split()
if len(u) != n:
    fail(f"line 2: expected {n} urgencies, got {len(u)}")
for x in u:
    if not 1 <= int(x) <= 10**6:
        fail(f"urgency {x} is outside 1..10^6")
