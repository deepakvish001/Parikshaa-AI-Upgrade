import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing t")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not a non-negative integer")
t = int(data[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
pos, total = 1, 0
for case in range(1, t + 1):
    if pos + 2 > len(data):
        fail(f"camper {case}: missing n and k")
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    if n < 1:
        fail(f"camper {case}: n = {n} is below 1")
    if not 0 <= k < (1 << 30):
        fail(f"camper {case}: k = {k} is outside 0..2^30 - 1")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 200000 at camper {case}")
    if pos + n > len(data):
        fail(f"camper {case}: expected {n} day codes")
    for i in range(n):
        v = int(data[pos + i])
        if not 0 <= v < (1 << 30):
            fail(f"camper {case}: a[{i + 1}] = {v} is outside 0..2^30 - 1")
    pos += n
if pos != len(data):
    fail(f"{len(data) - pos} extra tokens after the last camper")
