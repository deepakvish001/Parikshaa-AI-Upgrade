import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def ints(line, where):
    parts = line.split(" ")
    try:
        return [int(p) for p in parts]
    except ValueError:
        fail(f"{where}: expected integers separated by single spaces")


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 5000:
    fail(f"n = {n} is outside 1..5000")
a = ints(lines[1], "line 2")
if len(a) != n:
    fail(f"line 2: expected {n} values, got {len(a)}")
for v in a:
    if not -10 ** 9 <= v <= 10 ** 9:
        fail(f"value {v} is outside -10^9..10^9")
q = int(lines[2])
if not 1 <= q <= 200:
    fail(f"q = {q} is outside 1..200")
xs = ints(lines[3], "line 4")
if len(xs) != q:
    fail(f"line 4: expected {q} queries, got {len(xs)}")
for v in xs:
    if not -10 ** 9 <= v <= 10 ** 9:
        fail(f"query {v} is outside -10^9..10^9")
