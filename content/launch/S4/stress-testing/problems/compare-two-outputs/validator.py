import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("the input must end with a newline")
lines = text.split("\n")
lines.pop()  # the empty piece after the final newline
pos = 0


def take_count(what, lo, hi):
    global pos
    if pos >= len(lines):
        fail(f"missing the line with {what}")
    s = lines[pos]
    if not re.fullmatch(r"0|[1-9][0-9]*", s):
        fail(f"line {pos + 1}: {s!r} is not a count")
    v = int(s)
    if not lo <= v <= hi:
        fail(f"line {pos + 1}: {what} = {v} is outside {lo}..{hi}")
    pos += 1
    return v


tests = take_count("T", 1, 100)
total = 0
for t in range(1, tests + 1):
    for who in ("a", "b"):
        count = take_count(f"{who} of test {t}", 0, 1000)
        total += count
        for _ in range(count):
            if pos >= len(lines):
                fail(f"test {t}: the input ends inside the output lines")
            s = lines[pos]
            if len(s) > 60:
                fail(f"line {pos + 1}: {len(s)} characters, more than 60")
            if any(not 32 <= ord(ch) <= 126 for ch in s):
                fail(f"line {pos + 1}: a character outside the printable ASCII range")
            pos += 1
if total > 10000:
    fail(f"{total} output lines in all, more than 10000")
if pos != len(lines):
    fail(f"{len(lines) - pos} extra lines after the last test")
