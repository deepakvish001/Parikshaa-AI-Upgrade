import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
data = " ".join(lines).split()
if not data:
    fail("missing n")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for i in range(2 * n):
    v = int(data[1 + i])
    if not 1 <= v <= 10**9:
        who = "r" if i < n else "d"
        fail(f"{who}[{i % n + 1}] = {v} is outside 1..10^9")
