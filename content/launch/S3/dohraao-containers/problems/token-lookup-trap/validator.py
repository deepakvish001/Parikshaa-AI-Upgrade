import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail("the first line must be q, a positive integer")
q = int(lines[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q} command lines, got {len(lines) - 1}")
printing = 0
for i in range(1, q + 1):
    parts = lines[i].split(" ")
    cmd = parts[0]
    need = {"give": 3, "take": 3, "ask": 2, "kinds": 1}.get(cmd)
    if need is None:
        fail(f"command {i}: unknown command {cmd!r}")
    if len(parts) != need:
        fail(f"command {i}: {cmd} needs {need - 1} values after it")
    if need >= 2 and not re.fullmatch(r"[a-z]{1,8}", parts[1]):
        fail(f"command {i}: the name {parts[1]!r} must have 1 to 8 lowercase letters")
    if need == 3 and (not re.fullmatch(r"[1-9]\d*", parts[2]) or int(parts[2]) > 1000):
        fail(f"command {i}: the amount {parts[2]!r} is outside 1..1000")
    if cmd != "give":
        printing += 1
if printing == 0:
    fail("at least 1 command must be take, ask or kinds")
