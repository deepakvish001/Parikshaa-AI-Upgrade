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
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
asks = 0
for i in range(1, q + 1):
    parts = lines[i].split(" ")
    if parts[0] == "+":
        if len(parts) != 2 or not parts[1].isdigit():
            fail(f"line {i + 1}: expected '+ w'")
        w = int(parts[1])
        if not 1 <= w <= 10**9 or parts[1] != str(w):
            fail(f"line {i + 1}: w = {parts[1]} is outside 1..10^9")
    elif parts in (["-"], ["u"], ["?"]):
        asks += parts == ["?"]
    else:
        fail(f"line {i + 1}: unknown command {lines[i]!r}")
if asks == 0:
    fail("no '?' command")
