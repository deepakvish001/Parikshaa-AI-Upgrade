import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if len(lines) != 2:
    fail(f"expected exactly 2 lines, got {len(lines)}")
title, year = lines
if not 1 <= len(title) <= 60:
    fail(f"title length {len(title)} is outside 1..60")
if not re.fullmatch(r"[A-Za-z0-9.,'!:&-]+( [A-Za-z0-9.,'!:&-]+)*", title):
    fail(f"bad title {title!r}: letters, digits, . , ' ! : & -, single spaces between words")
if not re.fullmatch(r"[1-9][0-9]*", year):
    fail(f"bad year {year!r}")
if not 1950 <= int(year) <= 2026:
    fail(f"year {year} is outside 1950..2026")
