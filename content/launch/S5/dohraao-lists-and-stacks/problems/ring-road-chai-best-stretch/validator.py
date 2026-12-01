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
if len(first) != 2:
    fail("line 1: expected n and k")
n, k = int(first[0]), int(first[1])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
a = lines[1].split()
if len(a) != n:
    fail(f"line 2: expected {n} earnings, got {len(a)}")
for i, w in enumerate(a):
    if not -10**5 <= int(w) <= 10**5:
        fail(f"earning {i + 1} = {w} is outside -10^5..10^5")
