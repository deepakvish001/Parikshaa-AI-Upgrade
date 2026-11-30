import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data or not re.fullmatch(r"[1-9]\d*", data[0]):
    fail("the first token must be n, a positive integer")
n = int(data[0])
if not 1 <= n <= 70000:
    fail(f"n = {n} is outside 1..70000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for name, start in (("A", 1), ("B", 1 + n)):
    seen = set()
    for i in range(n):
        t = data[start + i]
        if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**9:
            fail(f"list {name}, id {i + 1}: {t!r} is outside 1..10^9")
        if t in seen:
            fail(f"list {name}: id {t} appears 2 times")
        seen.add(t)
