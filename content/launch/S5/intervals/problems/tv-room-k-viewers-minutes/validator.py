import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split("\n")
if data and data[-1] == "":
    data.pop()
if not data:
    fail("empty input")
t = int(data[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
line = 1
total_n = 0
for case in range(1, t + 1):
    if line >= len(data):
        fail(f"case {case}: missing n k")
    parts = data[line].split()
    line += 1
    if len(parts) != 2:
        fail(f"case {case}: expected n k")
    n, k = int(parts[0]), int(parts[1])
    if n < 1 or not 1 <= k <= 5 * 10**4:
        fail(f"case {case}: need n >= 1 and 1 <= k <= 5 * 10^4")
    total_n += n
    if total_n > 5 * 10**4:
        fail("sum of n is over 5 * 10^4")
    for i in range(n):
        if line >= len(data):
            fail(f"case {case}: missing student {i + 1}")
        p = data[line].split()
        line += 1
        if len(p) != 2:
            fail(f"line {line}: expected 2 numbers")
        l, r = int(p[0]), int(p[1])
        if not 0 <= l < r <= 10**6:
            fail(f"line {line}: need 0 <= l < r <= 10^6, got {l} {r}")
if line != len(data):
    fail("extra lines at the end")
