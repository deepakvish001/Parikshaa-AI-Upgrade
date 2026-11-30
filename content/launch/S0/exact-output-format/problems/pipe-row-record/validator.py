import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(text, lo, hi, what):
    if not text.isdigit() or not text.isascii() or (text[0] == "0" and text != "0"):
        fail(f"{what} {text!r} is not a whole number without a leading zero")
    if not lo <= int(text) <= hi:
        fail(f"{what} {text} is outside {lo}..{hi}")


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail(f"expected roll, name and marks separated by single spaces, got {len(parts)} parts")
roll, name, marks = parts
number(roll, 1, 999, "roll")
if not 1 <= len(name) <= 15:
    fail(f"name length {len(name)} is outside 1..15")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
    fail("name must have English letters only")
number(marks, 0, 100, "marks")
