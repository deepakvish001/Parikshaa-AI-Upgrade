import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
while lines and lines[-1].strip() == "":
    lines.pop()
if len(lines) < 2:
    fail("missing lines")
head = lines[0].split()
if len(head) != 2:
    fail("the first line must have n and q")
for name, tok in zip(("n", "q"), head):
    if not POS.fullmatch(tok) or int(tok) > 2000:
        fail(f"{name}: {tok!r} is outside 1..2000")
n, q = int(head[0]), int(head[1])
books = lines[1].split()
if len(books) != n:
    fail(f"the second line must have {n} ids, has {len(books)}")
for i, b in enumerate(books):
    if not POS.fullmatch(b) or int(b) > 10**9:
        fail(f"book {i + 1}: id {b!r} is outside 1..10^9")
if len(set(books)) != n:
    fail("the book ids are not all different")
if len(lines) != 2 + q:
    fail(f"expected {q} operation lines, got {len(lines) - 2}")
for j in range(q):
    parts = lines[2 + j].split()
    if len(parts) == 2 and parts[0] in ("rotl", "rotr"):
        if not POS.fullmatch(parts[1]) or int(parts[1]) > 10**9:
            fail(f"operation {j + 1}: k = {parts[1]!r} is outside 1..10^9")
    elif len(parts) == 3 and parts[0] == "rev":
        if not (POS.fullmatch(parts[1]) and POS.fullmatch(parts[2])):
            fail(f"operation {j + 1}: l and r must be positive integers")
        l, r = int(parts[1]), int(parts[2])
        if not 1 <= l <= r <= n:
            fail(f"operation {j + 1}: need 1 <= l <= r <= n, got {l} {r}")
    else:
        fail(f"operation {j + 1}: {lines[2 + j]!r} is not rotl k, rotr k or rev l r")
