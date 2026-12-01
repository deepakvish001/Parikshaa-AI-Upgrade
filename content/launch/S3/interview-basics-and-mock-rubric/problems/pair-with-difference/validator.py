import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"0|[1-9]\d*", x) for x in head):
    fail(f"line 1: {lines[0]!r} is not 'n k'")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..80000")
if not 0 <= k <= 2 * 10**9:
    fail(f"k = {k} is outside 0..2*10^9")
t = lines[1].split(" ")
if len(t) != n:
    fail(f"expected {n} balances, got {len(t)}")
for j, x in enumerate(t, 1):
    if not INT.fullmatch(x):
        fail(f"balance {j}: {x!r} is not an integer")
    if not -2 * 10**9 <= int(x) <= 2 * 10**9:
        fail(f"balance {j}: {x} is outside -2*10^9..2*10^9")
