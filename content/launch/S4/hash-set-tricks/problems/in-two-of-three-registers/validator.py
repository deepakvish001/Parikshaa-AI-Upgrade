import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if len(lines) != 6:
    fail(f"expected 6 lines (3 registers of 2 lines), got {len(lines)}")
for r in range(3):
    head = lines[2 * r].split()
    if len(head) != 1 or not INT.match(head[0]):
        fail(f"register {r + 1}: the size line must be 1 integer")
    k = int(head[0])
    if not 1 <= k <= 100000:
        fail(f"register {r + 1}: size {k} is outside 1..100000")
    ids = lines[2 * r + 1].split()
    if len(ids) != k:
        fail(f"register {r + 1}: expected {k} ids, got {len(ids)}")
    for t in ids:
        if not INT.match(t):
            fail(f"register {r + 1}: token {t!r} is not a non-negative integer")
        v = int(t)
        if not 1 <= v <= 10**9:
            fail(f"register {r + 1}: id {v} is outside 1..10^9")
