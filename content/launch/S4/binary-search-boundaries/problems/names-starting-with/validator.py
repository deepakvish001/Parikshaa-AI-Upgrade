import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


WORD = re.compile(r"[a-z]{1,10}$")
INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2 or not all(INT.match(t) for t in head):
    fail("first line must be 2 integers n q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
book = lines[1].split(" ")
if len(book) != n:
    fail(f"the diary line has {len(book)} names, expected {n}")
for i, s in enumerate(book):
    if not WORD.match(s):
        fail(f"name {i + 1} {s!r} is not 1..10 lowercase letters")
    if i and book[i - 1] > s:
        fail(f"names {i} and {i + 1} are not in dictionary order")
ps = lines[2].split(" ")
if len(ps) != q:
    fail(f"the prefix line has {len(ps)} prefixes, expected {q}")
for k, s in enumerate(ps):
    if not WORD.match(s):
        fail(f"prefix {k + 1} {s!r} is not 1..10 lowercase letters")
