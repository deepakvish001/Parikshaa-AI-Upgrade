import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and k")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
n, k = int(data[0]), int(data[1])
if not 2 <= n <= 100000:
    fail(f"n = {n} is outside 2..100000")
if not 0 <= k <= 2 * 10**9:
    fail(f"k = {k} is outside 0..2000000000")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
p = [int(x) for x in data[2:]]
for i in range(n):
    if not 0 <= p[i] <= 2 * 10**9:
        fail(f"p[{i + 1}] = {p[i]} is outside 0..2000000000")
    if i > 0 and p[i] <= p[i - 1]:
        fail(f"p[{i + 1}] = {p[i]} is not greater than p[{i}] = {p[i - 1]}")
