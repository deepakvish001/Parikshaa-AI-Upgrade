import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
pos = 1
cells = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"grid {case + 1}: missing the line with n and m")
    m_ = re.fullmatch(r"([1-9][0-9]*) ([1-9][0-9]*)", lines[pos])
    if not m_:
        fail(f"line {pos + 1}: expected 'n m'")
    n, m = int(m_.group(1)), int(m_.group(2))
    cells += n * m
    if cells > 200000:
        fail("the sum of n * m is above 2 * 10^5")
    pos += 1
    for r in range(n):
        if pos >= len(lines):
            fail(f"grid {case + 1}: expected {n} rows")
        parts = lines[pos].split(" ")
        if len(parts) != m or not all(re.fullmatch(r"[1-9][0-9]*", p) for p in parts):
            fail(f"line {pos + 1}: expected {m} positive integers with single spaces")
        for p in parts:
            if int(p) > 10**9:
                fail(f"line {pos + 1}: value {p} is above 10^9")
        pos += 1
if pos != len(lines):
    fail(f"expected {pos} lines, got {len(lines)}")
