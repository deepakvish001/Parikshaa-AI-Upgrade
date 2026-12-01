import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")


def nums(line, count, what):
    parts = line.split(" ")
    if len(parts) != count:
        fail(f"expected {count} {what}, got {len(parts)}")
    out = []
    for i, t in enumerate(parts):
        if not INT.fullmatch(t) or t == "-0":
            fail(f"{what} {i + 1}: {t!r} is not an integer")
        v = int(t)
        if not -10**9 <= v <= 10**9:
            fail(f"{what} {i + 1}: {v} is outside -10^9..10^9")
        out.append(v)
    return out


a = nums(lines[1], n, "stops")
for i in range(1, n):
    if a[i] <= a[i - 1]:
        fail(f"stops are not strictly increasing at position {i + 1}")
nums(lines[2], q, "points")
