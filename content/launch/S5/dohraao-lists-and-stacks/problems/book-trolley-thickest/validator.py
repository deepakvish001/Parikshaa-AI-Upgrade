import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 10**5:
    fail(f"q = {q} is outside 1..10^5")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
size = 0
questions = 0
for k in range(1, q + 1):
    parts = lines[k].split()
    if not parts:
        fail(f"line {k + 1}: empty")
    op = int(parts[0])
    if op in (1, 2):
        if len(parts) != 2:
            fail(f"line {k + 1}: operation {op} needs a thickness")
        x = int(parts[1])
        if not 1 <= x <= 10**5:
            fail(f"line {k + 1}: thickness {x} is outside 1..10^5")
        size += 1
    elif op in (3, 4, 5):
        if len(parts) != 1:
            fail(f"line {k + 1}: operation {op} takes no number")
        if op in (3, 4):
            if size == 0:
                fail(f"line {k + 1}: removal from an empty trolley")
            size -= 1
        else:
            questions += 1
    else:
        fail(f"line {k + 1}: unknown operation {op}")
if questions == 0:
    fail("no question (operation 5) in the test")
