import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if len(lines) < 2:
    fail("expected 2 lines")
s, p = lines[0].strip(), lines[1].strip()
if any(x.strip() for x in lines[2:]):
    fail("extra text after the 2 lines")
for name, t in (("s", s), ("p", p)):
    if not 1 <= len(t) <= 200000:
        fail(f"|{name}| = {len(t)} is outside 1..200000")
    if any(not "a" <= c <= "z" for c in t):
        fail(f"{name} has a character that is not a lowercase letter")
