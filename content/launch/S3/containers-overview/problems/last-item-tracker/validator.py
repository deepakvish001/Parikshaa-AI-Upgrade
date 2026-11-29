import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"\d+", lines[0]):
    fail("missing q")
q = int(lines[0])
if not 1 <= q <= 10**5:
    fail(f"q = {q} is outside 1..10^5")
if len(lines) != 1 + q:
    fail(f"expected {q} operation lines, got {len(lines) - 1}")
seen_last = False
for i in range(q):
    op = lines[1 + i]
    m = re.fullmatch(r"add (\d+)", op)
    if m:
        if not 1 <= int(m.group(1)) <= 10**6 or m.group(1)[0] == "0":
            fail(f"operation {i + 1}: x = {m.group(1)} is outside 1..10^6")
    elif op == "last":
        seen_last = True
    elif op != "undo":
        fail(f"operation {i + 1}: {op!r} is not 'add x', 'undo' or 'last'")
if not seen_last:
    fail("there is no 'last' operation")
