import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected exactly 2 lines, got {len(lines)}")
city, p = lines
if not 1 <= len(city) <= 15:
    fail(f"city length {len(city)} is outside 1..15")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in city):
    fail("city must have English letters only")
if not p.isdigit() or not p.isascii() or len(p) != 6:
    fail("the PIN code must be exactly 6 digits")
if not 100000 <= int(p) <= 999999:
    fail(f"PIN code {p} is outside 100000..999999")
