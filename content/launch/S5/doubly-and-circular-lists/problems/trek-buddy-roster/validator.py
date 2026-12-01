import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 5:
    fail("too few lines")
n, head = map(int, lines[0].split())
if not 1 <= n <= 25000:
    fail(f"n = {n} is outside 1..25000")
if not 1 <= head <= n:
    fail("head is outside 1..n")
val = list(map(int, lines[1].split()))
nxt = list(map(int, lines[2].split()))
bud = list(map(int, lines[3].split()))
if not (len(val) == len(nxt) == len(bud) == n):
    fail("lines 2 to 4 must have n numbers each")
if any(not 1 <= v <= 1000 for v in val):
    fail("a value is outside 1..1000")
if any(not 0 <= x <= n for x in nxt) or any(not 0 <= x <= n for x in bud):
    fail("a next or buddy link is outside 0..n")
seen = [False] * (n + 1)
p, count = head, 0
while p != 0:
    if seen[p]:
        fail("the next links have a cycle")
    seen[p] = True
    count += 1
    p = nxt[p - 1]
if count != n:
    fail("the list from head does not contain all n cards")
q = int(lines[4])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != 5 + q:
    fail(f"expected {5 + q} lines, got {len(lines)}")
for i in range(q):
    m = re.fullmatch(r"(val|bud|nxt) ([0-9]+)|(setval|setbud) ([0-9]+) ([0-9]+)", lines[5 + i])
    if not m:
        fail(f"operation {i + 1}: bad format")
    x = int(m.group(2) or m.group(4))
    if not 1 <= x <= 2 * n:
        fail(f"operation {i + 1}: id {x} is outside 1..2n")
    if m.group(3) == "setval" and not 1 <= int(m.group(5)) <= 1000:
        fail(f"operation {i + 1}: value outside 1..1000")
    if m.group(3) == "setbud" and not 0 <= int(m.group(5)) <= 2 * n:
        fail(f"operation {i + 1}: buddy outside 0..2n")
