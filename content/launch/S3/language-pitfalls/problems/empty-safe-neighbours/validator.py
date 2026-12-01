import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
NAT = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not NAT.fullmatch(lines[0]) or not 1 <= int(lines[0]) <= 20000:
    fail(f"q: {lines[0] if lines else ''!r} is outside 1..20000")
q = int(lines[0])
if len(lines) != q + 1:
    fail(f"expected {q} list lines, got {len(lines) - 1}")
total = 0
for j in range(1, q + 1):
    t = lines[j].split(" ")
    if not NAT.fullmatch(t[0]):
        fail(f"line {j + 1}: k = {t[0]!r} is not a non-negative integer")
    k = int(t[0])
    if len(t) != k + 1:
        fail(f"line {j + 1}: k = {k} but {len(t) - 1} values follow")
    for x in t[1:]:
        if not INT.fullmatch(x) or not -2 * 10**9 <= int(x) <= 2 * 10**9:
            fail(f"line {j + 1}: {x!r} is outside -2*10^9..2*10^9")
    total += k
if total > 60000:
    fail(f"the total of all k is {total}, over 60000")
