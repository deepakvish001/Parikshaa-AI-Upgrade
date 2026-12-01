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
    if not INT.match(tok) or tok == "-0":
        fail(f"token {tok!r} is not an integer")
t = int(data[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
pos = 1
total = 0
for c in range(1, t + 1):
    if pos + 2 > len(data):
        fail(f"test {c}: missing n and k")
    n, k = int(data[pos]), int(data[pos + 1])
    if not 1 <= n <= 100000:
        fail(f"test {c}: n = {n} is outside 1..100000")
    if not 1 <= k <= n:
        fail(f"test {c}: k = {k} is outside 1..n")
    if pos + 2 + n > len(data):
        fail(f"test {c}: expected {n} entries")
    for i in range(n):
        v = int(data[pos + 2 + i])
        if not -10**9 <= v <= 10**9:
            fail(f"test {c}: entry {i + 1} = {v} is outside -10^9..10^9")
    pos += 2 + n
    total += n
if pos != len(data):
    fail(f"extra tokens after test {t}")
if total > 100000:
    fail(f"the total of n is {total}, more than 100000")
