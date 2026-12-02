import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not INT.match(lines[0]):
    fail("line 1 must be n")
n = int(lines[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2 or not all(INT.match(p) for p in parts):
        fail(f"line {i + 1}: expected 2 integers separated by 1 space")
    l, r = int(parts[0]), int(parts[1])
    if not 0 <= l < r <= 10**9:
        fail(f"line {i + 1}: l = {l}, r = {r} break 0 <= l < r <= 10^9")
