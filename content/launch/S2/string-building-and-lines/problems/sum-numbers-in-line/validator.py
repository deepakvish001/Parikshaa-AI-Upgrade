import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a new line")
if len(text) > 800000:
    fail(f"input has {len(text)} characters, more than 800000")
lines = text[:-1].split("\n")
if not lines[0].isdigit():
    fail("line 1 must be one integer t")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    words = lines[k].split(" ")
    if not 1 <= len(words) <= 10000:
        fail(f"line {k + 1}: {len(words)} words, expected 1..10000")
    for w in words:
        if not 1 <= len(w) <= 13:
            fail(f"line {k + 1}: word {w!r} must have 1..13 characters (single spaces only)")
        if not all(("a" <= ch <= "z") or ("0" <= ch <= "9") for ch in w):
            fail(f"line {k + 1}: word {w!r} may only have small letters and digits")
        if w.isdigit():
            if len(w) > 1 and w[0] == "0":
                fail(f"line {k + 1}: number {w} has a leading zero")
            if int(w) > 10 ** 12:
                fail(f"line {k + 1}: number {w} is more than 10^12")
