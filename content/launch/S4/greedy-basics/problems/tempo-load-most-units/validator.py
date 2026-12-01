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
num = r"[1-9][0-9]*"
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(num, t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
m, cap = int(head[0]), int(head[1])
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if not 1 <= cap <= 10**9:
    fail(f"C = {cap} is outside 1..10^9")
if len(lines) != m + 1:
    fail(f"expected {m + 1} lines, got {len(lines)}")
for i in range(1, m + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2 or not all(re.fullmatch(num, t) for t in parts):
        fail(f"line {i + 1}: {lines[i]!r} is not 2 positive integers")
    c, u = int(parts[0]), int(parts[1])
    if not 1 <= c <= 10**9:
        fail(f"kind {i}: c = {c} is outside 1..10^9")
    if not 1 <= u <= 10**6:
        fail(f"kind {i}: u = {u} is outside 1..10^6")
