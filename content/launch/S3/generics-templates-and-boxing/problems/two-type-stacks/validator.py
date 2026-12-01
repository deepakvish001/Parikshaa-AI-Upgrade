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
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 1 + q:
    fail(f"expected {1 + q} lines, got {len(lines)}")
prints = 0
for i in range(q):
    parts = lines[1 + i].split(" ")
    op = parts[0]
    if op == "pushn":
        if len(parts) != 2:
            fail(f"operation {i + 1}: pushn needs exactly 1 value")
        x = int(parts[1])
        if not -10 ** 9 <= x <= 10 ** 9:
            fail(f"operation {i + 1}: x = {x} is outside -10^9..10^9")
    elif op == "pushw":
        if len(parts) != 2:
            fail(f"operation {i + 1}: pushw needs exactly 1 word")
        s = parts[1]
        if not 1 <= len(s) <= 10 or not all("a" <= c <= "z" for c in s):
            fail(f"operation {i + 1}: word {s!r} is not 1..10 lowercase letters")
    elif op in ("popn", "popw", "sizes"):
        if len(parts) != 1:
            fail(f"operation {i + 1}: {op} takes no value")
        prints += 1
    else:
        fail(f"operation {i + 1}: unknown operation {op!r}")
if prints == 0:
    fail("no operation prints anything")
