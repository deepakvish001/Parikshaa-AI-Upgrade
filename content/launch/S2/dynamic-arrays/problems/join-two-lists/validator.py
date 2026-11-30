import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def check_list(count_line, values_line, name, where):
    k = int(count_line)
    if not 0 <= k <= 30000:
        fail(f"line {where}: {name} = {k} is outside 0..30000")
    if k == 0:
        if values_line != "":
            fail(f"line {where + 1}: must be empty when {name} = 0")
        return
    if values_line != values_line.strip() or "  " in values_line:
        fail(f"line {where + 1}: values must be separated by single spaces")
    parts = values_line.split(" ")
    if len(parts) != k:
        fail(f"line {where + 1}: expected {k} values, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not -10**9 <= v <= 10**9:
            fail(f"line {where + 1}: {v} is outside -10^9..10^9")


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
check_list(lines[0], lines[1], "n", 1)
check_list(lines[2], lines[3], "m", 3)
