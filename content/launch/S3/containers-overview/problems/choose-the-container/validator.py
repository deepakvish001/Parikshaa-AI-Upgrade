import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("missing q")
q = int(lines[0])
if not 2 <= q <= 200000:
    fail(f"q = {q} is outside 2..200000")
if len(lines) != 1 + q:
    fail(f"expected {q} operations, got {len(lines) - 1}")
size = 0
gets = 0
for k in range(q):
    parts = lines[1 + k].split()
    if not parts:
        fail(f"operation {k + 1}: empty line")
    op = parts[0]
    if op in ("pf", "pb", "get"):
        if len(parts) != 2:
            fail(f"operation {k + 1}: {op} needs 1 number")
        v = int(parts[1])
        if op == "get":
            if not 1 <= v <= size:
                fail(f"operation {k + 1}: get {v} but the size is {size}")
            gets += 1
        else:
            if not 1 <= v <= 10 ** 9:
                fail(f"operation {k + 1}: x = {v} is outside 1..10^9")
            size += 1
    elif op in ("of", "ob"):
        if len(parts) != 1:
            fail(f"operation {k + 1}: {op} takes no number")
        if size == 0:
            fail(f"operation {k + 1}: {op} on an empty sequence")
        size -= 1
    else:
        fail(f"operation {k + 1}: unknown operation {op}")
if gets == 0:
    fail("there is no get")
