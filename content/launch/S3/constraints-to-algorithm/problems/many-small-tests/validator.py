import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 100000:
    fail(f"t = {t} is outside 1..100000")
pos = 1
total = 0
for k in range(t):
    if pos >= len(data):
        fail(f"van {k + 1}: missing n")
    n = int(data[pos])
    pos += 1
    if n < 1:
        fail(f"van {k + 1}: n = {n} is below 1")
    total += n
    if total > 200000:
        fail(f"the total of n passes 200000 at van {k + 1}")
    if pos + n > len(data):
        fail(f"van {k + 1}: expected {n} PIN codes")
    for i in range(n):
        v = int(data[pos + i])
        if not 1 <= v <= 10 ** 6:
            fail(f"van {k + 1}, parcel {i + 1}: PIN code {v} is outside 1..10^6")
    pos += n
if pos != len(data):
    fail(f"expected {pos} numbers, got {len(data)}")
