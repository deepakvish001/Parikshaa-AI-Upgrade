import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("empty input")
t = int(data[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(data) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} tokens, got {len(data)}")
total = 0
for k in range(t):
    tok, s = data[1 + 2 * k], data[2 + 2 * k]
    if not tok.isdigit():
        fail(f"strip {k + 1}: n {tok!r} is not a positive integer")
    n = int(tok)
    if not 1 <= n <= 800000:
        fail(f"strip {k + 1}: n = {n} is outside 1..800000")
    if len(s) != n:
        fail(f"strip {k + 1}: length {len(s)} but n = {n}")
    if s.strip("01"):
        fail(f"strip {k + 1}: only the characters 0 and 1 are allowed")
    total += n
if total > 800000:
    fail(f"the lengths add up to {total} > 800000")
