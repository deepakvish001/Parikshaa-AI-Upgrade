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
    fail(f"expected a name and an age separated by one space, got {lines[0]!r}")
name, age = parts
if not (1 <= len(name) <= 20 and name.isascii() and name.isalpha()):
    fail(f"bad name {name!r}: must be 1 to 20 English letters")
if not age.isdigit() or (len(age) > 1 and age[0] == "0"):
    fail(f"bad age {age!r}")
if not 1 <= int(age) <= 120:
    fail(f"age {age} is outside 1..120")
