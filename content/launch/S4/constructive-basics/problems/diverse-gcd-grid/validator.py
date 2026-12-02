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
if len(data) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} tokens, got {len(data)}")
total = 0
for k in range(t):
    r, c = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if not 1 <= r <= 500:
        fail(f"test {k + 1}: r = {r} is outside 1..500")
    if not 1 <= c <= 500:
        fail(f"test {k + 1}: c = {c} is outside 1..500")
    total += r * c
if total > 100000:
    fail(f"the total of r * c is {total}, more than 100000")
