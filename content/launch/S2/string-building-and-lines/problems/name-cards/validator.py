import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a new line")
lines = text[:-1].split("\n")
if not lines[0].isdigit():
    fail("line 1 must be one integer n")
n = int(lines[0])
if not 1 <= n <= 10000:
    fail(f"n = {n} is outside 1..10000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    words = lines[k].split(" ")
    if len(words) != 3:
        fail(f"line {k + 1}: expected exactly 3 words with single spaces")
    for w in words:
        if not 1 <= len(w) <= 25:
            fail(f"line {k + 1}: word length {len(w)} is outside 1..25")
        if not all(("a" <= ch <= "z") or ("A" <= ch <= "Z") for ch in w):
            fail(f"line {k + 1}: only English letters are allowed in a word")
