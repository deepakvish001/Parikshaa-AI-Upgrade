import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing T")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"T: {data[0]!r} is not a positive integer")
t = int(data[0])
if not 1 <= t <= 10000:
    fail(f"T = {t} is outside 1..10000")
if len(data) != 1 + t:
    fail(f"expected {1 + t} tokens, got {len(data)}")
total = 0
for k in range(1, t + 1):
    s = data[k]
    if not re.fullmatch(r"[()\[\]{}]+", s):
        fail(f"string {k}: only ()[]{{}} are allowed")
    if len(s) > 200000:
        fail(f"string {k}: length {len(s)} is over 200000")
    total += len(s)
if total > 500000:
    fail(f"total length {total} is over 500000")
