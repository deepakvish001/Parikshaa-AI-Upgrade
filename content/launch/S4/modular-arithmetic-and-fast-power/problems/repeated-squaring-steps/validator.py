import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
data = text.split()
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
q = int(data[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} tokens, got {len(data)}")
if len(lines) != 1 + q:
    fail(f"expected {1 + q} lines, got {len(lines)}")
for i in range(q):
    parts = lines[1 + i].split()
    if len(parts) != 2:
        fail(f"line {i + 2} must have 2 numbers")
    x, k = int(parts[0]), int(parts[1])
    if not 0 <= x <= 10**18:
        fail(f"query {i + 1}: x = {x} is outside 0..10^18")
    if not 0 <= k <= 10**18:
        fail(f"query {i + 1}: k = {k} is outside 0..10^18")
