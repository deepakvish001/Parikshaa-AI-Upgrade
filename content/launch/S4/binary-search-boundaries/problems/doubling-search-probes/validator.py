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
a = lines[1].split(" ")
if len(a) != n:
    fail(f"expected {n} card numbers on line 2, got {len(a)}")
prev = 0
for i, t in enumerate(a):
    if not num.fullmatch(t) or not 1 <= int(t) <= 10**9:
        fail(f"card number {i + 1}: {t!r} is not an integer in 1..10^9")
    if int(t) <= prev:
        fail(f"card number {i + 1} ({t}) is not larger than the one before it")
    prev = int(t)
xs = lines[2].split(" ")
if len(xs) != q:
    fail(f"expected {q} asked numbers on line 3, got {len(xs)}")
for i, t in enumerate(xs):
    if not num.fullmatch(t) or not 1 <= int(t) <= 10**9:
        fail(f"asked number {i + 1}: {t!r} is not an integer in 1..10^9")
