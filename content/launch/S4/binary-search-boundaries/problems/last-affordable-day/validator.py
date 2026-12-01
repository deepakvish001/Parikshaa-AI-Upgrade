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
num = re.compile(r"[1-9][0-9]*")
head = lines[0].split(" ")
if len(head) != 2 or not all(num.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
p = lines[1].split(" ")
if len(p) != n:
    fail(f"expected {n} prices on line 2, got {len(p)}")
prev = 0
for i, t in enumerate(p):
    if not num.fullmatch(t) or not 1 <= int(t) <= 10**9:
        fail(f"price {i + 1}: {t!r} is not an integer in 1..10^9")
    if int(t) < prev:
        fail(f"price {i + 1} ({t}) is lower than the price before it")
    prev = int(t)
b = lines[2].split(" ")
if len(b) != q:
    fail(f"expected {q} budgets on line 3, got {len(b)}")
for i, t in enumerate(b):
    if not num.fullmatch(t) or not 1 <= int(t) <= 10**9:
        fail(f"budget {i + 1}: {t!r} is not an integer in 1..10^9")
