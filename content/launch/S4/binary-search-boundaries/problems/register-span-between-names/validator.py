import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAME = re.compile(r"[a-z]{1,10}$")
INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("missing lines")
head = lines[0].split()
if len(head) != 2 or not all(INT.match(t) for t in head):
    fail("first line must be 2 integers n q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
book = lines[1].split(" ")
if len(book) != n:
    fail(f"the book line has {len(book)} names, expected {n}")
for i, s in enumerate(book):
    if not NAME.match(s):
        fail(f"name {i + 1} {s!r} is not 1..10 lowercase letters")
    if i and book[i - 1] > s:
        fail(f"names {i} and {i + 1} are not in dictionary order")
for k in range(q):
    parts = lines[2 + k].split(" ")
    if len(parts) != 2 or not all(NAME.match(s) for s in parts):
        fail(f"question {k + 1} is not 2 names of 1..10 lowercase letters")
    if parts[0] > parts[1]:
        fail(f"question {k + 1}: x {parts[0]!r} comes after y {parts[1]!r}")
