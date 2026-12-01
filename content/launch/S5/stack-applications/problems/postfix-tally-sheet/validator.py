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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for q in range(t):
    k = int(lines[1 + 2 * q])
    toks = lines[2 + 2 * q].split(" ")
    if not 1 <= k <= 199999:
        fail(f"expression {q + 1}: k = {k} is outside 1..199999")
    if len(toks) != k:
        fail(f"expression {q + 1}: expected {k} tokens, got {len(toks)}")
    total += k
    st = []
    for tok in toks:
        if tok in ("+", "-", "*"):
            if len(st) < 2:
                fail(f"expression {q + 1}: operator {tok} has fewer than 2 numbers below it")
            b, a = st.pop(), st.pop()
            v = a + b if tok == "+" else a - b if tok == "-" else a * b
            if abs(v) > 10**18:
                fail(f"expression {q + 1}: a value leaves -10^18..10^18")
            st.append(v)
        else:
            if not tok.isdigit() or (len(tok) > 1 and tok[0] == "0"):
                fail(f"expression {q + 1}: bad token {tok!r}")
            v = int(tok)
            if v > 10000:
                fail(f"expression {q + 1}: number {v} is above 10000")
            st.append(v)
    if len(st) != 1:
        fail(f"expression {q + 1}: {len(st)} numbers are left at the end, expected 1")
if total > 200000:
    fail(f"total tokens {total} > 200000")
