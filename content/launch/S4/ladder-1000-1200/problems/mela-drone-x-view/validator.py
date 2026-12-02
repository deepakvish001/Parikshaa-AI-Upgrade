import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|[1-9][0-9]*")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not INT.fullmatch(lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
pos = 1
total = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"test case {case + 1} is missing")
    head = lines[pos].split(" ")
    if len(head) != 2 or not all(INT.fullmatch(x) for x in head):
        fail(f"test case {case + 1}: bad size line {lines[pos]!r}")
    n, m = int(head[0]), int(head[1])
    if not (1 <= n <= 100000 and 1 <= m <= 100000):
        fail(f"test case {case + 1}: n = {n}, m = {m} out of range")
    total += n * m
    if total > 100000:
        fail("the total number of plots is over 10^5")
    pos += 1
    for i in range(n):
        if pos >= len(lines):
            fail(f"test case {case + 1}: row {i + 1} is missing")
        parts = lines[pos].split(" ")
        if len(parts) != m:
            fail(f"test case {case + 1}, row {i + 1}: expected {m} values, got {len(parts)}")
        for x in parts:
            if not INT.fullmatch(x) or int(x) > 10**9:
                fail(f"test case {case + 1}, row {i + 1}: bad value {x!r}")
        pos += 1
if pos != len(lines):
    fail("extra lines after the last test case")
