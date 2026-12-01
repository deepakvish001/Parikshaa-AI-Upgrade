import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0].strip())
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
s = lines[1]
if len(s) != n:
    fail(f"line 2 has {len(s)} characters, expected {n}")
if set(s) - set("RWB"):
    fail("line 2 has a character other than R, W, B")
