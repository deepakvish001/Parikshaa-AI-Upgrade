import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
while lines and lines[-1].strip() == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d*", lines[0].strip()):
    fail("the first line must be q")
q = int(lines[0])
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if len(lines) != 1 + q:
    fail(f"expected {q} command lines, got {len(lines) - 1}")
INT = r"(0|-?[1-9]\d*)"
ID = r"([1-9]\d*)"
seen = set()
sends = 0
for k in range(q):
    s = lines[1 + k].strip()
    m = re.fullmatch(rf"add {ID} {INT}", s)
    if m:
        pid, t = int(m.group(1)), int(m.group(2))
        if not 1 <= pid <= 10**6:
            fail(f"line {k + 1}: id {pid} is outside 1..10^6")
        if pid in seen:
            fail(f"line {k + 1}: id {pid} is added a 2nd time")
        if not -2 * 10**9 <= t <= 2 * 10**9:
            fail(f"line {k + 1}: t = {t} is outside -2 * 10^9 .. 2 * 10^9")
        seen.add(pid)
        continue
    m = re.fullmatch(rf"cancel {ID}", s)
    if m:
        if int(m.group(1)) not in seen:
            fail(f"line {k + 1}: cancel of an id that was never added")
        continue
    if s == "send":
        sends += 1
        continue
    fail(f"line {k + 1}: {s!r} is not add id t, cancel id or send")
if sends == 0:
    fail("there is no send line")
