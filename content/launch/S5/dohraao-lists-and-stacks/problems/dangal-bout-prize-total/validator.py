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
s = lines[1].split()
if len(s) != n:
    fail(f"line 2: expected {n} strengths, got {len(s)}")
for i, w in enumerate(s):
    v = int(w)
    if not 1 <= v <= 10**6:
        fail(f"strength {i + 1} = {v} is outside 1..10^6")
