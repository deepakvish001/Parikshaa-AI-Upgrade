import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = r"0|[1-9][0-9]*"
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
head = lines[0].split(" ") if lines else []
if len(head) != 3 or not all(re.fullmatch(INT, t) for t in head):
    fail("first line is not 3 integers n r k")
n, r, k = map(int, head)
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 0 <= r <= 3500:
    fail(f"r = {r} is outside 0..3500")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
seen = set()
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) != 3 or not all(re.fullmatch(INT, t) for t in parts):
        fail(f"line {i + 1}: expected 3 integers")
    pid, rating, solved = map(int, parts)
    if not 1 <= pid <= 10**6:
        fail(f"line {i + 1}: id {pid} is outside 1..10^6")
    if pid in seen:
        fail(f"line {i + 1}: id {pid} appears twice")
    seen.add(pid)
    if not 800 <= rating <= 3500:
        fail(f"line {i + 1}: rating {rating} is outside 800..3500")
    if solved not in (0, 1):
        fail(f"line {i + 1}: solved flag {solved} is not 0 or 1")
