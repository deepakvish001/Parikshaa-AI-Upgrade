import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(INT.fullmatch(t) for t in head):
    fail(f"line 1: {lines[0]!r} is not 'n L'")
n, L = int(head[0]), int(head[1])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if not -4 * 10**18 <= L <= 4 * 10**18:
    fail(f"L = {L} is outside -4*10^18..4*10^18")
if len(lines) != n + 1:
    fail(f"expected {n} pair lines, got {len(lines) - 1}")
for j in range(1, n + 1):
    t = lines[j].split(" ")
    if len(t) != 2 or not all(INT.fullmatch(x) for x in t):
        fail(f"line {j + 1}: {lines[j]!r} is not 'a b'")
    for x in t:
        if not -2 * 10**9 <= int(x) <= 2 * 10**9:
            fail(f"line {j + 1}: {x} is outside -2*10^9..2*10^9")
