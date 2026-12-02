import re
import sys
from collections import Counter


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
lists = []
for row, want in ((1, n), (2, n + 1)):
    parts = lines[row].split(" ")
    if len(parts) != want:
        fail(f"line {row + 1}: expected {want} codes, got {len(parts)}")
    for k, t in enumerate(parts):
        if not re.fullmatch(r"[1-9][0-9]*", t):
            fail(f"line {row + 1}, code {k + 1}: {t!r} is not a positive integer")
        if int(t) > 10**18:
            fail(f"line {row + 1}, code {k + 1}: {t} is above 10^18")
    lists.append(Counter(int(t) for t in parts))
left = lists[1] - lists[0]
if sum(left.values()) != 1 or lists[0] - lists[1]:
    fail("the evening list is not the morning list plus exactly 1 extra code")
