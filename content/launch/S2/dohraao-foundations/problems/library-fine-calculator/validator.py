import datetime
import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not lines[0].isdigit():
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
pattern = re.compile(r"(\d\d)-(\d\d)-(\d{4}) (\d\d)-(\d\d)-(\d{4})")
for k in range(1, t + 1):
    m = pattern.fullmatch(lines[k])
    if not m:
        fail(f"line {k + 1}: expected 'DD-MM-YYYY DD-MM-YYYY'")
    d1, m1, y1, d2, m2, y2 = map(int, m.groups())
    try:
        a = datetime.date(y1, m1, d1)
        b = datetime.date(y2, m2, d2)
    except ValueError:
        fail(f"line {k + 1}: not a real date")
    if not (2000 <= y1 <= 2099 and 2000 <= y2 <= 2099):
        fail(f"line {k + 1}: years must be 2000..2099")
    if b < a:
        fail(f"line {k + 1}: the return date is before the issue date")
