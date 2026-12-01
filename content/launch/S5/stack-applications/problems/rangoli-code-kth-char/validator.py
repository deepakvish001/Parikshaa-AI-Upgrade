import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    parts = lines[q].split(" ")
    if len(parts) != 2:
        fail(f"line {q + 1}: expected 's p'")
    s, ps = parts
    if not ps.isdigit() or ps != str(int(ps)) or not 1 <= int(ps) <= 10**18:
        fail(f"line {q + 1}: p = {ps} is outside 1..10^18")
    if not s:
        fail(f"line {q + 1}: empty code")
    total += len(s)
    depth = 0
    i = 0
    n = len(s)
    while i < n:
        c = s[i]
        if "a" <= c <= "z":
            i += 1
        elif c.isdigit():
            j = i
            while j < n and s[j].isdigit():
                j += 1
            num = s[i:j]
            if num[0] == "0" or len(num) > 3:
                fail(f"line {q + 1}: multiplier {num} is not in 1..999 without leading zero")
            if j >= n or s[j] != "[":
                fail(f"line {q + 1}: a multiplier must be followed by '['")
            if j + 1 >= n or s[j + 1] == "]":
                fail(f"line {q + 1}: an empty block []")
            depth += 1
            i = j + 1
        elif c == "]":
            if depth == 0:
                fail(f"line {q + 1}: ']' without '['")
            depth -= 1
            i += 1
        else:
            fail(f"line {q + 1}: bad character {c!r} at {i}")
    if depth != 0:
        fail(f"line {q + 1}: a '[' is not closed")
if total > 200000:
    fail(f"total length {total} > 200000")
