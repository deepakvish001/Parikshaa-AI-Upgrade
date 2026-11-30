import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if len(lines) != 1:
    fail(f"expected exactly one line, got {len(lines)}")
line = lines[0]
if not re.fullmatch(r"\S+( \S+)*", line):
    fail("tokens must be separated by single spaces, with no space at either end")
toks = line.split(" ")
if not 1 <= len(toks) <= 100000:
    fail(f"{len(toks)} tokens is outside 1..100000")
for k, tok in enumerate(toks):
    if not re.fullmatch(r"[0-6]|W|wd|nb[1-6]?", tok):
        fail(f"token {k + 1}: {tok!r} is not a ball")
