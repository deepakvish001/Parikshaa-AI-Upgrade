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
if len(parts) != 2:
    fail(f"expected a ticket and a name separated by one space, got {lines[0]!r}")
t, name = parts
if not t.isdigit() or (len(t) > 1 and t[0] == "0"):
    fail(f"bad ticket {t!r}")
if not 1 <= int(t) <= 10 ** 15:
    fail(f"ticket {t} is outside 1..10^15")
if not (1 <= len(name) <= 20 and name.isascii() and name.isalpha()):
    fail(f"bad name {name!r}: must be 1 to 20 English letters")
