import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected exactly 2 lines, got {len(lines)}")
s, title = lines
if not s.isdigit() or (len(s) > 1 and s[0] == "0"):
    fail(f"bad shelf number {s!r}")
if not 1 <= int(s) <= 500:
    fail(f"shelf {s} is outside 1..500")
if not 1 <= len(title) <= 80:
    fail(f"title length {len(title)} is outside 1..80")
allowed = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ")
bad = [c for c in title if c not in allowed]
if bad:
    fail(f"character {bad[0]!r} is not allowed in the title")
if title[0] == " " or title[-1] == " " or "  " in title:
    fail("the title starts or ends with a space, or has 2 spaces in a row")
