import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 70000:
    fail(f"n = {n} is outside 1..70000")
if not 1 <= q <= 10:
    fail(f"q = {q} is outside 1..10")
marks = lines[1].split()
if len(marks) != n:
    fail(f"line 2: expected {n} marks, got {len(marks)}")
for m in marks:
    if not 1 <= int(m) <= 10**9:
        fail(f"mark {m} is outside 1..10^9")
ks = lines[2].split()
if len(ks) != q:
    fail(f"line 3: expected {q} values of k, got {len(ks)}")
for k in ks:
    if not 1 <= int(k) <= n:
        fail(f"k = {k} is outside 1..n")
