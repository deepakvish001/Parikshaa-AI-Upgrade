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
if len(parts) != 3:
    fail(f"expected 3 words separated by single spaces, got {len(parts)} parts")
for i, w in enumerate(parts, 1):
    if not 1 <= len(w) <= 12:
        fail(f"word {i} has length {len(w)}, outside 1..12")
    if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in w):
        fail(f"word {i} must have English letters only")
