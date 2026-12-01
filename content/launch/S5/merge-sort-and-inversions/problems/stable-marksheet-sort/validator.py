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
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..5*10^4")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
seen = set()
for q in range(1, n + 1):
    parts = lines[q].split()
    if len(parts) != 2:
        fail(f"line {q + 1}: expected a name and marks")
    name, m = parts[0], int(parts[1])
    if not re.fullmatch(r"[a-z]{1,10}", name):
        fail(f"line {q + 1}: bad name {name!r}")
    if name in seen:
        fail(f"line {q + 1}: name {name} appears twice")
    seen.add(name)
    if not 0 <= m <= 500:
        fail(f"line {q + 1}: marks {m} outside 0..500")
