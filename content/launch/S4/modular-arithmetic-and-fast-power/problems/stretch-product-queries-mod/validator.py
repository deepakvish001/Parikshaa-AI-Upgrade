import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
data = text.split()
if len(data) < 2:
    fail("missing n and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
if len(lines) != 2 + q or len(lines[1].split()) != n:
    fail("expected the n codes on line 2 and 1 query per line after it")
for i in range(n):
    v = int(data[2 + i])
    if not 1 <= v <= 1000000006:
        fail(f"a[{i + 1}] = {v} is outside 1..1000000006")
for k in range(q):
    l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
    if not 1 <= l <= r <= n:
        fail(f"query {k + 1}: l = {l}, r = {r} break 1 <= l <= r <= n")
