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
if len(head) != 1:
    fail(f"line 1: expected 1 number, got {len(head)}")
try:
    n = int(head[0])
except ValueError:
    fail("line 1: n must be an integer")
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
SIZE = {"O": 2, "D": 3, "W": 3, "T": 4}
for i in range(1, n + 1):
    parts = lines[i].split()
    if not parts or parts[0] not in SIZE:
        fail(f"line {i + 1}: the entry must start with O, D, W or T")
    if len(parts) != SIZE[parts[0]]:
        fail(f"line {i + 1}: {parts[0]} needs {SIZE[parts[0]]} items, got {len(parts)}")
    try:
        nums = [int(s) for s in parts[1:]]
    except ValueError:
        fail(f"line {i + 1}: account numbers and amounts must be integers")
    ids = nums[:2] if parts[0] == "T" else nums[:1]
    for a in ids:
        if not 1 <= a <= 10**9:
            fail(f"line {i + 1}: account {a} is outside 1..1000000000")
    if parts[0] != "O" and not 1 <= nums[-1] <= 10**9:
        fail(f"line {i + 1}: amount {nums[-1]} is outside 1..1000000000")
