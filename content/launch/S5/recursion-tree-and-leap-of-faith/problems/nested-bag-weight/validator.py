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
if not 1 <= t <= 100:
    fail(f"t = {t} is outside 1..100")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    s = lines[q]
    total += len(s)
    # One bag: "(" weight { bag } ")". Checked without recursion.
    i, depth, n = 0, 0, len(s)
    if n == 0 or s[0] != "(":
        fail(f"line {q + 1}: a bag must start with '('")
    while i < n:
        c = s[i]
        if c == "(":
            if depth == 0 and i > 0:
                fail(f"line {q + 1}: more than one outer bag")
            depth += 1
            if depth > 2000:
                fail(f"line {q + 1}: nesting deeper than 2000")
            i += 1
            j = i
            while j < n and s[j].isdigit():
                j += 1
            if j == i:
                fail(f"line {q + 1}: a bag at position {i} has no weight")
            w = s[i:j]
            if w[0] == "0" or not 1 <= int(w) <= 1000:
                fail(f"line {q + 1}: weight {w} is not in 1..1000 (no leading zeros)")
            i = j
            if i >= n or s[i] not in "()":
                fail(f"line {q + 1}: after a weight comes '(' or ')'")
        elif c == ")":
            depth -= 1
            if depth < 0:
                fail(f"line {q + 1}: ')' without a bag")
            i += 1
        else:
            fail(f"line {q + 1}: unexpected character {c!r}")
    if depth != 0:
        fail(f"line {q + 1}: a bag is not closed")
if total > 5 * 10**5:
    fail(f"total length {total} is more than 5 * 10^5")
