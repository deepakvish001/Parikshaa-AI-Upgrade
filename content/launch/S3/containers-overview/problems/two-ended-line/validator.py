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
if not 1 <= q <= 2 * 10**5:
    fail(f"q = {q} is outside 1..2*10^5")
if len(lines) != 1 + q:
    fail(f"expected {q} operation lines, got {len(lines) - 1}")
pops = 0
for i in range(q):
    op = lines[1 + i]
    m = re.fullmatch(r"(pf|pb) ([1-9]\d*)", op)
    if m:
        if int(m.group(2)) > 10**9:
            fail(f"operation {i + 1}: x = {m.group(2)} is outside 1..10^9")
    elif op in ("of", "ob"):
        pops += 1
    else:
        fail(f"operation {i + 1}: {op!r} is not 'pf x', 'pb x', 'of' or 'ob'")
if pops == 0:
    fail("there is no 'of' or 'ob' operation")
