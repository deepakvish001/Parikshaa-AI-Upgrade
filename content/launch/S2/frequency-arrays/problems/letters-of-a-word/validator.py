import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
word = lines[0]
if not 1 <= len(word) <= 100000:
    fail(f"the word has {len(word)} letters, outside 1..100000")
for ch in word:
    if not "a" <= ch <= "z":
        fail(f"{ch!r} is not a lowercase letter")
