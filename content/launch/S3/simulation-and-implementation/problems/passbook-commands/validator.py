import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail("line 1 is not 'q'")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
CAP = 10**15
bal = done = earned = 0
for i in range(1, q + 1):
    line = lines[i]
    m = re.fullmatch(r"(DEPOSIT|WITHDRAW|INTEREST) ([1-9]\d*)", line)
    if line == "PRINT":
        continue
    if not m:
        fail(f"line {i + 1}: {line!r} is not a command")
    cmd, v = m.group(1), int(m.group(2))
    if cmd == "INTEREST":
        if not 1 <= v <= 1000:
            fail(f"line {i + 1}: rate {v} is outside 1..1000")
        add = bal * v // 10000
        bal += add
        earned += add
    else:
        if not 1 <= v <= 10**9:
            fail(f"line {i + 1}: amount {v} is outside 1..10^9")
        if cmd == "DEPOSIT":
            bal += v
        else:
            fee = 0 if done < 3 else 1500
            if bal >= v + fee:
                bal -= v + fee
                done += 1
    if bal > CAP or earned > CAP:
        fail(f"line {i + 1}: the balance or the interest total passes 10^15 paise")
