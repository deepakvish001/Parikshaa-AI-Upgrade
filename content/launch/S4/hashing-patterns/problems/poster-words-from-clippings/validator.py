import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
for which, (cnt_line, words_line) in (("newspaper", (lines[0], lines[1])), ("headline", (lines[2], lines[3]))):
    if not re.fullmatch(r"[1-9][0-9]*", cnt_line):
        fail(f"{which} count {cnt_line!r} is not a positive integer")
    k = int(cnt_line)
    if not 1 <= k <= 100000:
        fail(f"{which} count {k} is outside 1..100000")
    words = words_line.split(" ")
    if len(words) != k:
        fail(f"expected {k} {which} words, got {len(words)}")
    for i, w in enumerate(words):
        if not re.fullmatch(r"[a-z]{1,10}", w):
            fail(f"{which} word {i + 1}: {w!r} is not 1 to 10 lowercase letters")
