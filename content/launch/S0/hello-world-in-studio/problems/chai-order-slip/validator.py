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
    fail("expected the name and the cups separated by one space")
name, cups = parts
if not 1 <= len(name) <= 20:
    fail(f"name length {len(name)} is outside 1..20")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
    fail("name must have English letters only")
if not cups.isdigit() or not cups.isascii():
    fail("cups must be a whole number")
if len(cups) > 1 and cups[0] == "0":
    fail("cups has a leading zero")
if not 1 <= int(cups) <= 50:
    fail(f"cups {cups} is outside 1..50")
