import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(token, lo, hi, what):
    if not token.isdigit() or not token.isascii():
        fail(f"{what} must be a whole number")
    if len(token) > 1 and token[0] == "0":
        fail(f"{what} has a leading zero")
    value = int(token)
    if not lo <= value <= hi:
        fail(f"{what} {value} is outside {lo}..{hi}")


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail("expected name, roll and room separated by single spaces")
name, roll, room = parts
if not 1 <= len(name) <= 20:
    fail(f"name length {len(name)} is outside 1..20")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
    fail("name must have English letters only")
number(roll, 1, 1000000, "roll")
number(room, 1, 500, "room")
