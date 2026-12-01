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
inline = set()
prints = 0
for k in range(1, q + 1):
    parts = lines[k].split()
    if not parts:
        fail(f"line {k + 1}: empty")
    op = parts[0]
    if op in ("J", "L"):
        if len(parts) != 2:
            fail(f"line {k + 1}: {op} needs a player")
        x = int(parts[1])
        if not 1 <= x <= 100000:
            fail(f"line {k + 1}: player {x} is outside 1..100000")
        if op == "J":
            if x in inline:
                fail(f"line {k + 1}: player {x} is already in the line")
            inline.add(x)
        else:
            if x not in inline:
                fail(f"line {k + 1}: player {x} is not in the line")
            inline.remove(x)
    elif op in ("T", "N"):
        if len(parts) != 1:
            fail(f"line {k + 1}: {op} takes nothing")
        prints += 1
    else:
        fail(f"line {k + 1}: unknown command {op}")
if prints == 0:
    fail("no command prints anything")
