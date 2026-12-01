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
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
seen = set()
prints = 0
for i in range(1, q + 1):
    parts = lines[i].split()
    if not parts:
        fail(f"line {i + 1}: empty")
    op = parts[0]
    if op in ("F", "B", "P"):
        if len(parts) != 2:
            fail(f"line {i + 1}: {op} needs one coach number")
        x = int(parts[1])
        if not 1 <= x <= 100000:
            fail(f"line {i + 1}: coach {x} is outside 1..100000")
        if op != "P":
            if x in seen:
                fail(f"line {i + 1}: coach {x} is attached a second time")
            seen.add(x)
        else:
            prints += 1
    elif op in ("f", "b"):
        if len(parts) != 1:
            fail(f"line {i + 1}: {op} takes nothing")
        prints += 1
    else:
        fail(f"line {i + 1}: unknown command {op}")
if prints == 0:
    fail("no command prints anything")
