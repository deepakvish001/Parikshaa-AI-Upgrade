import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected 'n m'")
n, m = int(head[0]), int(head[1])
if not (1 <= n <= 4 * 10**4 and 1 <= m <= 4 * 10**4):
    fail("n and m must be in 1..4 * 10^4")
for k, cnt, name in ((1, n, "r"), (2, n, "p"), (3, m, "s")):
    vals = lines[k].split()
    if len(vals) != cnt:
        fail(f"line {k + 1}: expected {cnt} values of {name}, got {len(vals)}")
    for v in vals:
        if not 1 <= int(v) <= 10**5:
            fail(f"line {k + 1}: {name} = {v} is outside 1..10^5")
