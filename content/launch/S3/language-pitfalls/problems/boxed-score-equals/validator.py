import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAT = re.compile(r"0|[1-9]\d*")
NAME = re.compile(r"[a-z]{1,10}")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not NAT.fullmatch(lines[0]) or not 1 <= int(lines[0]) <= 20000:
    fail(f"n: {lines[0] if lines else ''!r} is outside 1..20000")
n = int(lines[0])
if len(lines) != 2 * n + 1:
    fail(f"expected {2 * n} rank lines, got {len(lines) - 1}")
for j in range(1, 2 * n + 1):
    t = lines[j].split(" ")
    if len(t) != 2 or not NAME.fullmatch(t[0]):
        fail(f"line {j + 1}: {lines[j]!r} is not 'name points' with 1 to 10 lowercase letters")
    if not NAT.fullmatch(t[1]) or int(t[1]) > 10**6:
        fail(f"line {j + 1}: points {t[1]!r} are outside 0..10^6")
