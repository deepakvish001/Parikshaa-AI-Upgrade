import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
WORD = re.compile(r"[a-z]+$")
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, m or t")
if not INT.match(data[0]) or not INT.match(data[1]):
    fail("n and m must be integers")
n, m = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if len(data) != 3 + n + m:
    fail(f"expected {3 + n + m} tokens, got {len(data)}")
for w in data[2:]:
    if not WORD.match(w):
        fail(f"word {w[:20]!r} is not lowercase letters a-z")
if not 1 <= len(data[2]) <= 100000:
    fail(f"|t| = {len(data[2])} is outside 1..100000")
total = 0
for w in data[3:]:
    if len(w) > 100000:
        fail(f"a tile string has length {len(w)} > 100000")
    total += len(w)
if total > 500000:
    fail(f"total length of the tile strings is {total} > 500000")
