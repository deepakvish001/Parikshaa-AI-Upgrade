import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing t")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
t = int(data[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
pos = 1
total = 0
for c in range(t):
    if pos >= len(data):
        fail(f"case {c + 1}: missing n")
    n = int(data[pos])
    if not 1 <= n <= 100000:
        fail(f"case {c + 1}: n = {n} is outside 1..100000")
    if pos + 1 + n > len(data):
        fail(f"case {c + 1}: expected {n} readings")
    for i in range(n):
        v = int(data[pos + 1 + i])
        if not 1 <= v <= n:
            fail(f"case {c + 1}: q[{i + 1}] = {v} is outside 1..{n}")
    pos += 1 + n
    total += n
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
if total > 100000:
    fail(f"the sum of n is {total}, more than 100000")
