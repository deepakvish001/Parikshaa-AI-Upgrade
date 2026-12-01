import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
TOP = 10 ** 18
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 4 or not all(POS.fullmatch(x) for x in head):
    fail("line 1 is not 'q k a b' with 4 positive integers")
q, k, a, b = map(int, head)
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..10^5")
for name, v in (("k", k), ("a", a), ("b", b)):
    if v > TOP:
        fail(f"{name} = {v} is above 10^18")
if len(lines) != 1 + q:
    fail(f"expected {1 + q} lines, got {len(lines)}")
for i in range(q):
    p = lines[1 + i].split(" ")
    if len(p) != 2 or not all(POS.fullmatch(x) for x in p):
        fail(f"query {i + 1}: not 'l r' with 2 positive integers")
    l, r = int(p[0]), int(p[1])
    if not 1 <= l <= r <= TOP:
        fail(f"query {i + 1}: needs 1 <= l <= r <= 10^18, got {l} {r}")
