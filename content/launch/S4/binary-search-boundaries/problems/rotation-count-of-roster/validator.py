import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
num = re.compile(r"[1-9][0-9]*")
if not lines or not num.fullmatch(lines[0]):
    fail("first line is not a positive integer T")
T = int(lines[0])
if not 1 <= T <= 10000:
    fail(f"T = {T} is outside 1..10000")
if len(lines) != 1 + 2 * T:
    fail(f"expected {1 + 2 * T} lines, got {len(lines)}")
total = 0
for t in range(T):
    head = lines[1 + 2 * t]
    if not num.fullmatch(head):
        fail(f"chart {t + 1}: {head!r} is not a positive integer n")
    n = int(head)
    total += n
    if total > 100000:
        fail("the sum of n is over 100000")
    parts = lines[2 + 2 * t].split(" ")
    if len(parts) != n:
        fail(f"chart {t + 1}: expected {n} numbers, got {len(parts)}")
    a = []
    for i, s in enumerate(parts):
        if not num.fullmatch(s) or not 1 <= int(s) <= 10**6:
            fail(f"chart {t + 1}, number {i + 1}: {s!r} is not an integer in 1..10^6")
        a.append(int(s))
    if len(set(a)) != n:
        fail(f"chart {t + 1}: the staff numbers are not all different")
    drops = sum(1 for i in range(n - 1) if a[i] > a[i + 1])
    if drops > 1 or (drops == 1 and a[-1] > a[0]):
        fail(f"chart {t + 1}: not an increasing list turned right")
