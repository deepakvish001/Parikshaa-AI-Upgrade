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
total = 0


def read_list(k, who, case):
    global line
    prev_r = -1
    for i in range(k):
        if line >= len(data):
            fail(f"case {case}: missing slot {i + 1} of {who}")
        parts = data[line].split()
        line += 1
        if len(parts) != 2:
            fail(f"line {line}: expected 2 numbers")
        l, r = int(parts[0]), int(parts[1])
        if not 0 <= l < r <= 10**9:
            fail(f"line {line}: need 0 <= l < r <= 10^9, got {l} {r}")
        if l <= prev_r:
            fail(f"line {line}: {who}'s slots must be sorted with a gap between them")
        prev_r = r


for case in range(1, t + 1):
    if line >= len(data):
        fail(f"case {case}: missing n m")
    parts = data[line].split()
    line += 1
    if len(parts) != 2:
        fail(f"case {case}: expected n m")
    n, m = int(parts[0]), int(parts[1])
    if n < 1 or m < 1:
        fail(f"case {case}: n and m must be at least 1")
    total += n + m
    if total > 4 * 10**4:
        fail("sum of n + m is over 4 * 10^4")
    read_list(n, "Meera", case)
    read_list(m, "Kabir", case)
if line != len(data):
    fail("extra lines at the end")
