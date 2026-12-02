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
for d in range(t):
    if pos >= len(data):
        fail(f"day {d + 1}: missing n")
    n = int(data[pos])
    if not 1 <= n <= 200000:
        fail(f"day {d + 1}: n = {n} is outside 1..200000")
    total += n
    if total > 200000:
        fail("the total of n over all days is more than 200000")
    if pos + 1 + n > len(data):
        fail(f"day {d + 1}: expected {n} codes")
    for k in range(n):
        v = int(data[pos + 1 + k])
        if not 0 <= v < (1 << 30):
            fail(f"day {d + 1}: code {k + 1} = {v} is outside 0..2^30 - 1")
    pos += 1 + n
if pos != len(data):
    fail(f"{len(data) - pos} extra tokens at the end")
