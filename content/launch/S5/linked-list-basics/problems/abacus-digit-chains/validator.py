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
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 3 * c].split()
    if len(head) != 2:
        fail(f"pair {c + 1}: expected the two lengths")
    la, lb = map(int, head)
    for name, ln in (("first", la), ("second", lb)):
        if not 1 <= ln <= 100000:
            fail(f"pair {c + 1}: {name} length {ln} is outside 1..100000")
    total += la + lb
    for name, ln, row in (("first", la, lines[2 + 3 * c]), ("second", lb, lines[3 + 3 * c])):
        parts = row.split()
        if len(parts) != ln:
            fail(f"pair {c + 1}: the {name} number should have {ln} digits")
        if any(len(p) != 1 or not p.isdigit() for p in parts):
            fail(f"pair {c + 1}: the {name} number has a token that is not one digit")
        if ln > 1 and parts[-1] == "0":
            fail(f"pair {c + 1}: the {name} number has a leading zero (its last digit in list order)")
if total > 200000:
    fail(f"the total number of digits is {total} > 200000")
