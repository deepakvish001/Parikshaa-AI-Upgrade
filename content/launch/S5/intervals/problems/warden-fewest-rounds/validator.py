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
for case in range(t):
    if line >= len(data):
        fail(f"case {case + 1}: missing n")
    n = int(data[line])
    line += 1
    if n < 1:
        fail(f"case {case + 1}: n = {n} < 1")
    total_n += n
    if total_n > 3 * 10**4:
        fail("sum of n is over 3 * 10^4")
    for i in range(n):
        if line >= len(data):
            fail(f"case {case + 1}: missing student {i + 1}")
        parts = data[line].split()
        line += 1
        if len(parts) != 2:
            fail(f"line {line}: expected 2 numbers")
        l, r = int(parts[0]), int(parts[1])
        if not 1 <= l <= r <= 10**9:
            fail(f"line {line}: need 1 <= l <= r <= 10^9, got {l} {r}")
if line != len(data):
    fail("extra lines at the end")
