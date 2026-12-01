import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not re.fullmatch(r"[1-9][0-9]*", data[0]):
    fail(f"n = {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
total = 0
WORD = re.compile(r"[a-z]{1,20}")
for i in range(n):
    w = data[1 + i]
    if not WORD.fullmatch(w):
        fail(f"word {i + 1} = {w!r} is not 1..20 lowercase letters")
    total += len(w)
if total > 700000:
    fail(f"total length {total} is over 700000")
