import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def sheet(line, size, name):
    parts = line.split(" ")
    if len(parts) != size:
        fail(f"sheet {name}: expected {size} numbers, got {len(parts)}")
    vals = []
    for i, t in enumerate(parts):
        if not re.fullmatch(r"[1-9][0-9]*", t):
            fail(f"sheet {name}, number {i + 1}: {t!r} is not a positive integer")
        v = int(t)
        if v > 10**9:
            fail(f"sheet {name}, number {i + 1}: {v} is above 10^9")
        if vals and v < vals[-1]:
            fail(f"sheet {name}, number {i + 1}: {v} is smaller than the number before it")
        vals.append(v)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
sheet(lines[1], n, "A")
sheet(lines[2], m, "B")
