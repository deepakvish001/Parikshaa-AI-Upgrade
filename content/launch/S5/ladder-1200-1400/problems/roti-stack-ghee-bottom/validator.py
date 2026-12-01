import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 5 * 10**4:
    fail(f"q = {q} is outside 1..5 * 10^4")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
serves = 0
for i in range(1, q + 1):
    p = lines[i].split()
    if p[0] == "1" and len(p) == 3:
        if not 1 <= int(p[1]) <= 10**6:
            fail(f"line {i + 1}: x outside 1..10^6")
        if not 1 <= int(p[2]) <= 100:
            fail(f"line {i + 1}: c outside 1..100")
    elif p[0] == "2" and len(p) == 1:
        serves += 1
    elif p[0] == "3" and len(p) == 3:
        if not 1 <= int(p[1]) <= 10**7:
            fail(f"line {i + 1}: k outside 1..10^7")
        if not 1 <= int(p[2]) <= 10**6:
            fail(f"line {i + 1}: v outside 1..10^6")
    else:
        fail(f"line {i + 1}: bad command {lines[i]!r}")
if serves == 0:
    fail("no serve command")
