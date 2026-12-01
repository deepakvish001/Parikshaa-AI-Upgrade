import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
WORD = re.compile(r"[a-z]+")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
total = 0
for k in range(t):
    s = lines[1 + k]
    if not WORD.fullmatch(s):
        fail(f"word {k + 1} is not made of lowercase letters a..z only")
    if len(s) > 200000:
        fail(f"word {k + 1} is longer than 2*10^5")
    total += len(s)
    if total > 200000:
        fail(f"the total length passes 2*10^5 at word {k + 1}")
