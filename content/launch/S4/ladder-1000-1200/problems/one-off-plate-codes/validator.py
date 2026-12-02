import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, L = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= L <= 10:
    fail(f"L = {L} is outside 1..10")
if n * L > 500000:
    fail(f"n * L = {n * L} is more than 500000")
if len(lines) != n + 1:
    fail(f"expected {n} codes, got {len(lines) - 1}")
for i in range(1, n + 1):
    if not re.fullmatch(r"[A-Z0-9]{%d}" % L, lines[i]):
        fail(f"code {i}: {lines[i][:20]!r} is not {L} symbols from A..Z and 0..9")
