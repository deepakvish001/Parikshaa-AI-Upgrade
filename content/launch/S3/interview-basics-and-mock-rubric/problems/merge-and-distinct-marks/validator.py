import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
sizes = []
for name, at in (("A", 0), ("B", 2)):
    if not re.fullmatch(r"0|[1-9]\d*", lines[at]):
        fail(f"line {at + 1}: {lines[at]!r} is not a list size")
    size = int(lines[at])
    if not 0 <= size <= 20000:
        fail(f"list {name}: size {size} is outside 0..20000")
    t = lines[at + 1].split(" ") if size > 0 else []
    if size == 0 and lines[at + 1] != "":
        fail(f"list {name} is empty, so line {at + 2} must be empty")
    if len(t) != size:
        fail(f"list {name}: expected {size} scores, got {len(t)}")
    prev = None
    for j, x in enumerate(t, 1):
        if not INT.fullmatch(x):
            fail(f"list {name}, score {j}: {x!r} is not an integer")
        v = int(x)
        if not -10**9 <= v <= 10**9:
            fail(f"list {name}, score {j}: {v} is outside -10^9..10^9")
        if prev is not None and v < prev:
            fail(f"list {name} is not sorted at score {j}")
        prev = v
    sizes.append(size)
if sizes[0] + sizes[1] < 1:
    fail("both lists are empty")
