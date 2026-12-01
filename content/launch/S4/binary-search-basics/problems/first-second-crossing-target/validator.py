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
if len(head) != 3 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 3 positive integers")
a, b, q = (int(t) for t in head)
if not 1 <= a <= 10**9:
    fail(f"a = {a} is outside 1..10^9")
if not 1 <= b <= 10**9:
    fail(f"b = {b} is outside 1..10^9")
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    t = lines[i]
    if not re.fullmatch(r"0|[1-9][0-9]*", t):
        fail(f"line {i + 1}: {t!r} is not a non-negative integer")
    if int(t) > 10**18:
        fail(f"line {i + 1}: {t} is more than 10^18")
