import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be a positive integer t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c].split(" ")
    if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", x) for x in head):
        fail(f"case {c + 1}: first line must be 2 positive integers n and k")
    n, k = int(head[0]), int(head[1])
    if not 2 <= n <= 300000:
        fail(f"case {c + 1}: n = {n} is outside 2..300000")
    if not 1 <= k <= n - 1:
        fail(f"case {c + 1}: k = {k} is outside 1..n - 1")
    total += n
    if total > 300000:
        fail("the sum of n is above 3 * 10^5")
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"case {c + 1}: expected {n} prices, got {len(parts)}")
    for x in parts:
        if not re.fullmatch(r"[1-9][0-9]*", x) or int(x) > 10**9:
            fail(f"case {c + 1}: price {x!r} is not in 1..10^9")
