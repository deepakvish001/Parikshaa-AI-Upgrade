import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def pair(line, where):
    parts = line.split(" ")
    if len(parts) != 2:
        fail(f"{where}: expected two integers")
    out = []
    for p in parts:
        if not p.isdigit() or (len(p) > 1 and p[0] == "0"):
            fail(f"{where}: {p!r} is not a plain integer")
        out.append(int(p))
    return out


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
k, t = pair(lines[0], "line 1")
if not 1 <= k <= 50:
    fail(f"k = {k} is outside 1..50")
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != 1 + k + t:
    fail(f"expected {1 + k + t} lines, got {len(lines)}")
for i in range(1, 1 + k + t):
    a, b = pair(lines[i], f"line {i + 1}")
    if not (1 <= a <= 10**9 and 1 <= b <= 10**9):
        fail(f"line {i + 1}: values must be between 1 and 10^9")
