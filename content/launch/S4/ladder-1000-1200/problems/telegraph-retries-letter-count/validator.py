import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9][0-9]*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not INT.fullmatch(lines[0]) or not 1 <= int(lines[0]) <= 10000:
    fail("t must be 1..10000")
t = int(lines[0])
if len(lines) != 1 + 3 * t:
    fail(f"expected {3 * t} lines after t, got {len(lines) - 1}")
sn = sm = 0
for c in range(t):
    head = lines[1 + 3 * c].split(" ")
    if len(head) != 2 or not all(INT.fullmatch(x) for x in head):
        fail(f"message {c + 1}: bad line {lines[1 + 3 * c]!r}")
    n, m = int(head[0]), int(head[1])
    if not (2 <= n <= 200000 and 1 <= m <= 200000):
        fail(f"message {c + 1}: n = {n}, m = {m} out of range")
    sn += n
    sm += m
    if not re.fullmatch(r"[a-z]{%d}" % n, lines[2 + 3 * c]):
        fail(f"message {c + 1}: the word must be {n} lowercase letters")
    p = lines[3 + 3 * c].split(" ")
    if len(p) != m or not all(INT.fullmatch(x) and int(x) <= n - 1 for x in p):
        fail(f"message {c + 1}: need {m} stops in 1..n - 1")
if sn > 200000 or sm > 200000:
    fail("the sum of n or of m is over 2 * 10^5")
