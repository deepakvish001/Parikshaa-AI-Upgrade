import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
if "\r" in raw:
    fail("carriage return in input")
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for k in range(1, t + 1):
    s = lines[k]
    if not s:
        fail(f"line {k + 1}: empty message")
    if s[0] == " " or s[-1] == " " or "  " in s:
        fail(f"line {k + 1}: words must be separated by single spaces, with no space at the start or end")
    if any(not 32 <= ord(ch) <= 126 for ch in s):
        fail(f"line {k + 1}: characters must have codes 32..126")
    if len(s) > 100000:
        fail(f"line {k + 1}: longer than 10^5 characters")
    total += len(s)
    if total > 500000:
        fail("total length above 5·10^5")
    for w in s.split(" "):
        if len(w) > 160:
            fail(f"line {k + 1}: a word is longer than 160 characters")
