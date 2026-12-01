import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
q = int(data[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(data) != 1 + 3 * q:
    fail(f"expected {1 + 3 * q} tokens, got {len(data)}")
for k in range(q):
    a, b, c = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    if not 0 <= a <= 10**18:
        fail(f"query {k + 1}: a = {a} is outside 0..10^18")
    if not 0 <= b <= 10**9:
        fail(f"query {k + 1}: b = {b} is outside 0..10^9")
    if not 0 <= c <= 10**9:
        fail(f"query {k + 1}: c = {c} is outside 0..10^9")
