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
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != 1 + n + q:
    fail(f"expected {1 + n + q} lines, got {len(lines)}")
num = re.compile(r"-?(0|[1-9][0-9]*)")
for i in range(1, 1 + n + q):
    parts = lines[i].split(" ")
    if len(parts) != 2:
        fail(f"line {i + 1}: expected 2 integers")
    for t in parts:
        if not num.fullmatch(t) or t == "-0":
            fail(f"line {i + 1}: {t!r} is not an integer")
        if not -10**9 <= int(t) <= 10**9:
            fail(f"line {i + 1}: {t} is outside -10^9..10^9")
