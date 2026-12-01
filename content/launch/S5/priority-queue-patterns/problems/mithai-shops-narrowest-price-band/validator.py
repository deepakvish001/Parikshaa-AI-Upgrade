import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("input must end with a newline")
lines = data.split("\n")
lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
pos = 1
total = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"festival {case + 1}: missing k")
    parts = lines[pos].split()
    pos += 1
    if len(parts) != 1:
        fail(f"festival {case + 1}: the first line must be k")
    k = int(parts[0])
    if not 1 <= k <= 10**5:
        fail(f"festival {case + 1}: k = {k} is outside 1..10^5")
    for j in range(k):
        if pos >= len(lines):
            fail(f"festival {case + 1}: missing shop {j + 1}")
        parts = list(map(int, lines[pos].split()))
        pos += 1
        if not parts:
            fail(f"festival {case + 1}, shop {j + 1}: empty line")
        m = parts[0]
        if m < 1 or len(parts) != m + 1:
            fail(f"festival {case + 1}, shop {j + 1}: expected m >= 1 and then m prices")
        total += m
        prices = parts[1:]
        for i, p in enumerate(prices):
            if not 0 <= p <= 10**9:
                fail(f"festival {case + 1}, shop {j + 1}: price {p} is outside 0..10^9")
            if i > 0 and p < prices[i - 1]:
                fail(f"festival {case + 1}, shop {j + 1}: prices are not sorted")
if total > 10**5:
    fail(f"sum of all m = {total} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
