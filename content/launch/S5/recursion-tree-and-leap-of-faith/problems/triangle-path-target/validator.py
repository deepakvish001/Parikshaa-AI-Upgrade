import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
first = lines[0].split()
if len(first) != 1:
    fail("line 1: expected 1 number")
t = int(first[0])
if not 1 <= t <= 5:
    fail(f"t = {t} is outside 1..5")
pos = 1
paths = 0
for q in range(t):
    if pos >= len(lines):
        fail(f"triangle {q + 1}: missing")
    head = lines[pos].split(" ")
    if len(head) != 2:
        fail(f"line {pos + 1}: expected r and S")
    r, s = int(head[0]), int(head[1])
    if not 1 <= r <= 18:
        fail(f"line {pos + 1}: r = {r} is outside 1..18")
    if not 0 <= s <= 200:
        fail(f"line {pos + 1}: S = {s} is outside 0..200")
    pos += 1
    for i in range(1, r + 1):
        if pos >= len(lines):
            fail(f"triangle {q + 1}: row {i} missing")
        row = lines[pos].split(" ")
        if len(row) != i:
            fail(f"line {pos + 1}: row {i} must have {i} numbers separated by single spaces")
        for x in row:
            if not x.isdigit() or not 0 <= int(x) <= 9:
                fail(f"line {pos + 1}: {x!r} is not a digit 0..9")
        pos += 1
    paths += 1 << (r - 1)
if pos != len(lines):
    fail(f"expected {pos} lines, got {len(lines)}")
if paths > 5 * 2**17:
    fail(f"the triangles have {paths} paths in all, more than 5 * 2^17")
