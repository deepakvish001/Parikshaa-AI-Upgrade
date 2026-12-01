import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not re.fullmatch(r"[1-9][0-9]*", head[0]) or not re.fullmatch(r"0|[1-9][0-9]*", head[1]):
    fail(f"first line {lines[0]!r} is not n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 0 <= k <= 10:
    fail(f"k = {k} is outside 0..10")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} roll numbers on line 2, got {len(parts)}")
a = []
for i, t in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", t):
        fail(f"roll {i + 1}: {t!r} is not a positive integer")
    if int(t) > 10**6:
        fail(f"roll {i + 1}: {t} is above 10^6")
    a.append(int(t))
if len(set(a)) != n:
    fail("roll numbers are not distinct")
place = {v: p for p, v in enumerate(sorted(a))}
for i, v in enumerate(a):
    if abs(i - place[v]) > k:
        fail(f"roll {v} at position {i + 1} is {abs(i - place[v])} places from its sorted place, more than k = {k}")
