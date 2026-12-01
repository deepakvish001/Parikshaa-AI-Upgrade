import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines for t = {t}, got {len(lines)}")
for c in range(t):
    parts = lines[1 + c].split(" ")
    if len(parts) != 2 or not all(INT.fullmatch(p) for p in parts):
        fail(f"test {c + 1}: the line is not 'a b'")
    for name, p in zip("ab", parts):
        if not -2 * 10**9 <= int(p) <= 2 * 10**9:
            fail(f"test {c + 1}: {name} = {p} is outside -2*10^9..2*10^9")
