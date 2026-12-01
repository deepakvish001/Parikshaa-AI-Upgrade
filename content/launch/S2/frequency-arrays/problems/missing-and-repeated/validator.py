import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 2 <= n <= 100000:
    fail(f"n = {n} is outside 2..100000")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: numbers must be separated by single spaces")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
cnt = [0] * (n + 1)
for p in parts:
    v = int(p)
    if not 1 <= v <= n:
        fail(f"line 2: {v} is outside 1..{n}")
    cnt[v] += 1
twice = sum(1 for v in range(1, n + 1) if cnt[v] == 2)
zero = sum(1 for v in range(1, n + 1) if cnt[v] == 0)
if twice != 1 or zero != 1 or max(cnt) > 2:
    fail("exactly one number must appear twice and exactly one must be missing")
