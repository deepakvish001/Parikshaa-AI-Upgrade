import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
m = re.fullmatch(r"([0-9]+)\n([a-z]+)\n", text)
if not m:
    fail("input must be 2 lines: n, then n lowercase letters with no spaces")
if m.group(1) != str(int(m.group(1))):
    fail("n has a leading zero")
n = int(m.group(1))
if not 1 <= n <= 5000:
    fail(f"n = {n} is outside 1..5000")
if len(m.group(2)) != n:
    fail(f"the chant has {len(m.group(2))} letters, expected {n}")
