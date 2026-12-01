import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
WORD = re.compile(r"[a-z]+")
CODE = re.compile(r"[a-z0-9]+")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
sum_s = sum_c = 0
for k in range(t):
    s = lines[1 + 2 * k]
    c = lines[2 + 2 * k]
    if not WORD.fullmatch(s):
        fail(f"list {k + 1}: s is not 1 or more lowercase letters")
    if not CODE.fullmatch(c):
        fail(f"list {k + 1}: c is not 1 or more lowercase letters and digits")
    if len(s) > 200000 or len(c) > 200000:
        fail(f"list {k + 1}: a line is longer than 2*10^5")
    sum_s += len(s)
    sum_c += len(c)
    if sum_s > 200000:
        fail(f"the sum of |s| passes 2*10^5 at list {k + 1}")
    if sum_c > 200000:
        fail(f"the sum of |c| passes 2*10^5 at list {k + 1}")
