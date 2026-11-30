import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9][0-9]*")
INT = re.compile(r"-?(0|[1-9][0-9]*)")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("expected at least 2 lines")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 2:
    fail(f"expected {q + 2} lines, got {len(lines)}")
pays = lines[1].split(" ")
if len(pays) != n:
    fail(f"expected {n} pays on line 2, got {len(pays)}")
for i, t in enumerate(pays):
    if not POS.fullmatch(t) or int(t) > 10**9:
        fail(f"pay {i + 1}: {t!r} is not an integer in 1..10^9")
for j in range(2, q + 2):
    parts = lines[j].split(" ")
    if len(parts) != 3 or not POS.fullmatch(parts[0]) or not POS.fullmatch(parts[1]):
        fail(f"round {j - 1}: {lines[j]!r} is not 'l r x'")
    if not INT.fullmatch(parts[2]) or parts[2] == "-0":
        fail(f"round {j - 1}: x = {parts[2]!r} is not an integer")
    l, r, x = int(parts[0]), int(parts[1]), int(parts[2])
    if not 1 <= l <= r <= n:
        fail(f"round {j - 1}: need 1 <= l <= r <= n, got l = {l}, r = {r}")
    if not -10**9 <= x <= 10**9:
        fail(f"round {j - 1}: x = {x} is outside -10^9..10^9")
