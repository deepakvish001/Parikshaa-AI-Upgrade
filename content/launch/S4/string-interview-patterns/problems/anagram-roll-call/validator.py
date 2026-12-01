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
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
wall = lines[1].split(" ")
calls = lines[2].split(" ")
if len(wall) != n:
    fail(f"expected {n} wall words, got {len(wall)}")
if len(calls) != q:
    fail(f"expected {q} called words, got {len(calls)}")
total = 0
for w in wall + calls:
    if not re.fullmatch(r"[a-z]+", w):
        fail(f"word {w[:30]!r} is not 1 or more lowercase letters")
    total += len(w)
if total > 600000:
    fail(f"total length {total} is over 600000")
