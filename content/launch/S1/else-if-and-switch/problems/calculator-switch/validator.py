import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
m = re.fullmatch(r"(0|-?[1-9][0-9]*) ([-+*/%]) (0|-?[1-9][0-9]*)", lines[0])
if not m:
    fail(f"{lines[0]!r} is not 'a op b' with whole numbers, one of + - * / %, and single spaces")
for name, p in (("a", m.group(1)), ("b", m.group(3))):
    v = int(p)
    if not -10**9 <= v <= 10**9:
        fail(f"{name} = {v} is outside -10^9..10^9")
