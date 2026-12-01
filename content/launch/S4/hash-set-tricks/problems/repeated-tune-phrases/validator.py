import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if len(lines) < 2:
    fail("expected 2 lines")
head = lines[0].split()
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", x) for x in head):
    fail("the first line must be 2 positive integers n and L")
n, L = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= L <= 20:
    fail(f"L = {L} is outside 1..20")
s = lines[1]
if not re.fullmatch(r"[SRGM]+", s):
    fail("the second line must hold only the letters S, R, G, M")
if len(s) != n:
    fail(f"the tune has {len(s)} notes, expected {n}")
if any(x.strip() for x in lines[2:]):
    fail("extra text after the tune")
