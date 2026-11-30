import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(s, what):
    if not s.isdigit() or not s.isascii():
        fail(f"{what} must be digits only")
    if len(s) > 1 and s[0] == "0":
        fail(f"{what} must not have a leading zero")
    return int(s)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 2:
    fail("expected 2 numbers separated by one space")
runs = number(parts[0], "runs")
balls = number(parts[1], "balls")
if not 0 <= runs <= 400:
    fail(f"runs {runs} is outside 0..400")
if not 1 <= balls <= 300:
    fail(f"balls {balls} is outside 1..300")
