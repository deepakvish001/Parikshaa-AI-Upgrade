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
        fail(f"case {case}: missing L n")
    parts = data[line].split()
    line += 1
    if len(parts) != 2:
        fail(f"case {case}: expected L n")
    length, n = int(parts[0]), int(parts[1])
    if not 1 <= length <= 10**6 or n < 1:
        fail(f"case {case}: need 1 <= L <= 10^6 and n >= 1")
    total_n += n
    if total_n > 3 * 10**4:
        fail("sum of n is over 3 * 10^4")
    for i in range(n):
        if line >= len(data):
            fail(f"case {case}: missing offer {i + 1}")
        p = data[line].split()
        line += 1
        if len(p) != 3:
            fail(f"line {line}: expected 3 numbers")
        l, r, c = int(p[0]), int(p[1]), int(p[2])
        if not 0 <= l < r <= length:
            fail(f"line {line}: need 0 <= l < r <= L, got {l} {r}")
        if not 1 <= c <= 10**4:
            fail(f"line {line}: need 1 <= c <= 10^4, got {c}")
if line != len(data):
    fail("extra lines at the end")
