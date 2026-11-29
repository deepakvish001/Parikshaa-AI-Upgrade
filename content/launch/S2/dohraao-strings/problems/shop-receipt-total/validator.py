import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be n")
n = int(lines[0])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    m = re.fullmatch(r"[a-z]{1,15} ([1-9][0-9]{0,3}) (0|[1-9][0-9]{0,5})\.[0-9]{2}", lines[i])
    if not m:
        fail(f"line {i + 1}: expected 'item qty price' with two decimals")
    if int(m.group(1)) > 1000:
        fail(f"line {i + 1}: qty above 1000")
    if int(m.group(2)) > 100000:
        fail(f"line {i + 1}: price above 100000.00")
