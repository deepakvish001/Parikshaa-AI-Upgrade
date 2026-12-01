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
    fail("first line must be a positive integer q")
q = int(lines[0])
if not 1 <= q <= 10:
    fail(f"q = {q} is outside 1..10")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
total = 0
for i in range(1, q + 1):
    m = re.fullmatch(r"(0|[1-9][0-9]*) (0|[1-9][0-9]*)", lines[i])
    if not m:
        fail(f"line {i + 1} is not 2 integers 'a b' without leading zeros")
    if len(m.group(1)) > 10 or int(m.group(1)) > 10**9:
        fail(f"line {i + 1}: a is above 10^9")
    total += len(m.group(2))
if total > 100000:
    fail(f"the exponents have {total} digits in all, more than 100000")
