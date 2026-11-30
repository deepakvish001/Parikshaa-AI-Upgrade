import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
s = lines[0]
if not 1 <= len(s) <= 100000:
    fail(f"word length {len(s)} is outside 1..100000")
for ch in s:
    if not "a" <= ch <= "z":
        fail(f"word has {ch!r}, not a lowercase letter")
if not lines[1].isdigit():
    fail("k is not a non-negative integer")
k = int(lines[1])
if not 0 <= k <= 10**9:
    fail(f"k = {k} is outside 0..10^9")
