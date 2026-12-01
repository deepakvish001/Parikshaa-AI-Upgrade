import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", x) for x in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
s, t = lines[1], lines[2]
if not re.fullmatch(r"[a-z]+", s) or len(s) != n:
    fail(f"line 2 must be {n} lowercase letters")
if not re.fullmatch(r"[a-z]+", t) or len(t) != q:
    fail(f"line 3 must be {q} lowercase letters")
for i in range(1, n):
    if s[i] < s[i - 1]:
        fail(f"labels are not sorted at position {i + 1}: {s[i - 1]} then {s[i]}")
