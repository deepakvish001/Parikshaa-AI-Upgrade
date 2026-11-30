import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
data = sys.stdin.read().split()
if not data:
    fail("missing t")
if not POS.fullmatch(data[0]) or int(data[0]) > 100000:
    fail(f"t: {data[0]!r} is outside 1..100000")
t = int(data[0])
pos = 1
total = 0
for c in range(t):
    if pos >= len(data):
        fail(f"case {c + 1}: n is missing")
    tok = data[pos]
    if not POS.fullmatch(tok) or int(tok) > 200000:
        fail(f"case {c + 1}: n = {tok!r} is outside 1..200000")
    n = int(tok)
    total += n
    if total > 200000:
        fail(f"the sum of n passes 200000 at case {c + 1}")
    if pos + 1 + n > len(data):
        fail(f"case {c + 1}: expected {n} votes")
    for i in range(n):
        v = data[pos + 1 + i]
        if not POS.fullmatch(v) or int(v) > 10**6:
            fail(f"case {c + 1}, vote {i + 1}: id {v!r} is outside 1..10^6")
    pos += 1 + n
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
