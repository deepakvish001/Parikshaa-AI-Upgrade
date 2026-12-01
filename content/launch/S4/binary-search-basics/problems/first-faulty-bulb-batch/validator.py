import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(data) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} tokens, got {len(data)}")
total = 0
for k in range(t):
    n = int(data[1 + 2 * k])
    s = data[2 + 2 * k]
    if not 1 <= n <= 500000:
        fail(f"case {k + 1}: n = {n} is outside 1..500000")
    if len(s) != n:
        fail(f"case {k + 1}: the string has length {len(s)}, not {n}")
    if set(s) - {"G", "B"}:
        fail(f"case {k + 1}: the string has a letter other than G and B")
    if "BG" in s:
        fail(f"case {k + 1}: a G comes after a B, which the promise forbids")
    total += n
if total > 500000:
    fail(f"the sum of n is {total}, more than 500000")
