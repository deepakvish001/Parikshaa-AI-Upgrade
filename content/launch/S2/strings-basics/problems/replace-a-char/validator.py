import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def ok_char(ch):
    return ch.isascii() and ch.isalnum()


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
s, xy = lines
if not 1 <= len(s) <= 200000:
    fail(f"word length {len(s)} is outside 1..200000")
if not all(ok_char(ch) for ch in s):
    fail("the word must have only letters and digits")
if len(xy) != 3 or xy[1] != " " or not ok_char(xy[0]) or not ok_char(xy[2]):
    fail("line 2 must be two letters or digits x and y with one space between them")
