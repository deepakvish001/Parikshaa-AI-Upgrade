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
if len(parts) != 4:
    fail(f"expected 4 scores separated by single spaces, got {len(parts)} parts")
for i, score in enumerate(parts, 1):
    if not score.isdigit() or not score.isascii():
        fail(f"score {i} must be a whole number")
    if len(score) > 1 and score[0] == "0":
        fail(f"score {i}: no leading zeros")
    if not 0 <= int(score) <= 300:
        fail(f"score {i} = {score} is outside 0..300")
