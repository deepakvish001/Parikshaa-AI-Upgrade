import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not lines[0].isdigit():
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not 1 <= len(s) <= 18:
        fail(f"line {k + 1}: length {len(s)} is outside 1..18")
    for ch in s:
        if not "0" <= ch <= "9":
            fail(f"line {k + 1}: {ch!r} is not a digit")
