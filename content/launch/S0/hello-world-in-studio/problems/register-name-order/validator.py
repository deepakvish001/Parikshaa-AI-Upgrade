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
    fail(f"expected 2 words separated by one space, got {len(parts)} parts")
for label, w in zip(["first name", "surname"], parts):
    if not 1 <= len(w) <= 15:
        fail(f"{label} length {len(w)} is outside 1..15")
    if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in w):
        fail(f"{label} must have English letters only")
