import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
if len(raw) > 900 * 1024:
    fail("input over 900 KB")
lines = raw.split("\n")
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
    if parts[0] == "T":
        if len(parts) != 2 or len(parts[1]) != 1 or not "a" <= parts[1] <= "z":
            fail(f"line {i + 1}: expected 'T c' with one lowercase letter")
    elif parts[0] in ("D", "Q"):
        if len(parts) != 2 or not parts[1].isdigit() or parts[1] != str(int(parts[1])):
            fail(f"line {i + 1}: expected '{parts[0]} number'")
        v = int(parts[1])
        if not 1 <= v <= 10**9:
            fail(f"line {i + 1}: {v} is outside 1..10^9")
        asks += parts[0] == "Q"
    elif parts in (["U"], ["R"]):
        pass
    else:
        fail(f"line {i + 1}: unknown command {lines[i]!r}")
if asks == 0:
    fail("no Q command")
