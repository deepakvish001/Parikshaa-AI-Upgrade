import datetime
import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def to_date(text, where):
    if not re.fullmatch(r"\d\d-\d\d-\d\d\d\d", text):
        fail(f"{where}: {text!r} is not DD-MM-YYYY")
    d, m, y = int(text[0:2]), int(text[3:5]), int(text[6:10])
    if not 2000 <= y <= 2099:
        fail(f"{where}: year {y} is outside 2000..2099")
    try:
        return datetime.date(y, m, d)
    except ValueError:
        fail(f"{where}: {text} is not a real date")


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected two dates separated by one space")
    a = to_date(parts[0], f"line {k + 1}")
    b = to_date(parts[1], f"line {k + 1}")
    if b < a:
        fail(f"line {k + 1}: today is before the issue date")
