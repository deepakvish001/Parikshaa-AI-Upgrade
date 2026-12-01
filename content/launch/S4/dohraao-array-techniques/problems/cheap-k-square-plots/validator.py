import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 4:
    fail("missing n, m, k and S")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m, k, S = int(data[0]), int(data[1]), int(data[2]), int(data[3])
if not 1 <= n <= 600:
    fail(f"n = {n} is outside 1..600")
if not 1 <= m <= 600:
    fail(f"m = {m} is outside 1..600")
if not 1 <= k <= min(n, m):
    fail(f"k = {k} is outside 1..min(n, m)")
if not 0 <= S <= 10**18:
    fail(f"S = {S} is outside 0..10^18")
if len(data) != 4 + n * m:
    fail(f"expected {4 + n * m} tokens, got {len(data)}")
for t in range(n * m):
    v = int(data[4 + t])
    if not 0 <= v <= 10**9:
        fail(f"a[{t // m + 1}][{t % m + 1}] = {v} is outside 0..10^9")
