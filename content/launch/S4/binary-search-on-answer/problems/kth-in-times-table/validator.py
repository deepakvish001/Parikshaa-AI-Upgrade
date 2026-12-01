import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) != 3:
    fail(f"expected 3 tokens, got {len(data)}")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m, k = map(int, data)
if not 1 <= n <= 10**9:
    fail(f"n = {n} is outside 1..10^9")
if not 1 <= m <= 10**9:
    fail(f"m = {m} is outside 1..10^9")
if min(n, m) > 10**5:
    fail(f"min(n, m) = {min(n, m)} is over 10^5")
if not 1 <= k <= n * m:
    fail(f"k = {k} breaks 1 <= k <= n * m")
