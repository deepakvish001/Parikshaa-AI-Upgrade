import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(INT.match(t) for t in head):
    fail("line 1 must be n and m")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 200000 or not 1 <= m <= 200000:
    fail(f"n = {n}, m = {m} must be in 1..200000")
for k, cnt in ((1, n), (2, m)):
    t = lines[k].split(" ")
    if len(t) != cnt or not all(INT.match(x) for x in t):
        fail(f"line {k + 1}: expected {cnt} integers separated by single spaces")
    for x in t:
        if abs(int(x)) > 10**9:
            fail(f"line {k + 1}: {x} is outside -10^9..10^9")
