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
    fail("expected the name and the age separated by one space")
name, age = parts
if not 1 <= len(name) <= 20:
    fail(f"name length {len(name)} is outside 1..20")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
    fail("name must have English letters only")
if not age.isdigit() or not age.isascii():
    fail("age must be a whole number")
if len(age) > 1 and age[0] == "0":
    fail("age has a leading zero")
if not 1 <= int(age) <= 120:
    fail(f"age {age} is outside 1..120")
