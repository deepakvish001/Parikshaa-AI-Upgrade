import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens (n and n times), got {len(data)}")
PART = r"(0|[1-9][0-9]?)"
TIME = re.compile(rf"^{PART}:{PART}:{PART}$")
for i in range(n):
    t = data[1 + i]
    match = TIME.match(t)
    if not match:
        fail(f"time {i + 1}: '{t}' is not h:m:s without leading zeros")
    h, m, s = (int(x) for x in match.groups())
    if h > 23:
        fail(f"time {i + 1}: hour {h} is outside 0..23")
    if m > 59:
        fail(f"time {i + 1}: minute {m} is outside 0..59")
    if s > 59:
        fail(f"time {i + 1}: second {s} is outside 0..59")
