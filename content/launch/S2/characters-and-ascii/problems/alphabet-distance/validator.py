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
if not 1 <= t <= 100000:
    fail(f"t = {t} is outside 1..100000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected two letters separated by one space")
    for p in parts:
        if len(p) != 1 or not "a" <= p <= "z":
            fail(f"line {k + 1}: {p!r} is not one lowercase letter")
