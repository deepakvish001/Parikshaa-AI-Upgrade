import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
while lines and lines[-1].strip() == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d*", lines[0].strip()):
    fail("first line: q is not a positive integer")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != 1 + q:
    fail(f"expected {q} operation lines, got {len(lines) - 1}")
INT = re.compile(r"-?(0|[1-9]\d*)")
nexts = 0
for k in range(1, q + 1):
    w = lines[k].split()
    if w == ["next"]:
        nexts += 1
        continue
    if len(w) != 4 or w[0] != "add":
        fail(f"line {k}: expected 'next' or 'add name p time'")
    if not re.fullmatch(r"[a-z]{1,8}", w[1]):
        fail(f"line {k}: name {w[1]!r} must be 1 to 8 lowercase letters")
    if not INT.fullmatch(w[2]) or w[2] == "-0" or not -2 * 10**9 <= int(w[2]) <= 2 * 10**9:
        fail(f"line {k}: priority {w[2]!r} is outside -2*10^9..2*10^9")
    if not re.fullmatch(r"[1-9]\d*", w[3]) or int(w[3]) > 10**9:
        fail(f"line {k}: time {w[3]!r} is outside 1..10^9")
if nexts == 0:
    fail("no line is a next")
