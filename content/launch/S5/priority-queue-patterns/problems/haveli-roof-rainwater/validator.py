import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("input must end with a newline")
lines = data.split("\n")
lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
pos = 1
total = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"roof {case + 1}: missing header")
    head = lines[pos].split()
    pos += 1
    if len(head) != 2:
        fail(f"roof {case + 1}: header must be r c")
    rows, cols = map(int, head)
    if rows < 1 or cols < 1:
        fail(f"roof {case + 1}: r and c must be at least 1")
    total += rows * cols
    if total > 10**5:
        fail(f"the sum of r * c is above 10^5")
    for i in range(rows):
        if pos >= len(lines):
            fail(f"roof {case + 1}: missing row {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != cols:
            fail(f"roof {case + 1}, row {i + 1}: expected {cols} heights")
        for p in parts:
            v = int(p)
            if not 0 <= v <= 10**6:
                fail(f"roof {case + 1}, row {i + 1}: height {v} is outside 0..10^6")
if pos != len(lines):
    fail("extra lines at the end")
