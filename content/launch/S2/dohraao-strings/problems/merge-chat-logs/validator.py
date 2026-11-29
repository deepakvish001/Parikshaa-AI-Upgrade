import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
m0 = re.fullmatch(r"(0|[1-9][0-9]*) (0|[1-9][0-9]*)", lines[0])
if not m0:
    fail("first line must be 'n m'")
n, m = int(m0.group(1)), int(m0.group(2))
if not (0 <= n <= 20000 and 0 <= m <= 20000 and n + m >= 1):
    fail(f"n = {n}, m = {m} break 0 <= n, m <= 20000 and n + m >= 1")
if len(lines) != n + m + 1:
    fail(f"expected {n + m + 1} lines, got {len(lines)}")
pat = re.compile(r"([01][0-9]|2[0-3]):[0-5][0-9] [a-z]{1,12} ([!-~]|[!-~][ -~]*[!-~])")
total = 0
for start, count in ((1, n), (n + 1, m)):
    prev = ""
    for k in range(start, start + count):
        s = lines[k]
        mm = pat.fullmatch(s)
        if not mm:
            fail(f"line {k + 1}: expected 'HH:MM name message'")
        if len(mm.group(2)) > 80:
            fail(f"line {k + 1}: message longer than 80")
        if s[:5] < prev:
            fail(f"line {k + 1}: time goes back inside one log")
        prev = s[:5]
        total += len(s)
if total > 400000:
    fail(f"total length {total} is more than 400000")
