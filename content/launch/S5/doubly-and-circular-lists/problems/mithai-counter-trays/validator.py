import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected c and q")
c, q = map(int, head)
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if not 1 <= c <= 40000:
    fail(f"c = {c} is outside 1..40000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    m = re.fullmatch(r"get ([0-9]+)|put ([0-9]+) ([0-9]+) ([12])", lines[i])
    if not m:
        fail(f"line {i + 1}: expected 'get key' or 'put key value class'")
    key = int(m.group(1) or m.group(2))
    if not 1 <= key <= 10**5:
        fail(f"line {i + 1}: key {key} is outside 1..10^5")
    if m.group(3) is not None and not 1 <= int(m.group(3)) <= 10**4:
        fail(f"line {i + 1}: value is outside 1..10^4")
