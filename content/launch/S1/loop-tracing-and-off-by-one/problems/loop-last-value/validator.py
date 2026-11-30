import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail(f"expected 3 numbers separated by a single space, got {len(parts)} parts")
for name, p in zip(["a", "b", "k"], parts):
    if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a whole number without leading zeros")
a, b, k = map(int, parts)
if not -2 * 10 ** 9 <= a <= 2 * 10 ** 9:
    fail(f"a = {a} is outside -2*10^9..2*10^9")
if not -2 * 10 ** 9 <= b <= 2 * 10 ** 9:
    fail(f"b = {b} is outside -2*10^9..2*10^9")
if not 1 <= k <= 10 ** 9:
    fail(f"k = {k} is outside 1..10^9")
rounds = 0 if a >= b else (b - a + k - 1) // k
if rounds > 10 ** 6:
    fail(f"the loop runs {rounds} rounds, more than 10^6")
