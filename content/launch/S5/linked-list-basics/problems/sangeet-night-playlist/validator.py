import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("too few lines")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n q")
n, q = map(int, head)
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
songs = lines[1].split()
if len(songs) != n:
    fail(f"line 2: expected {n} songs, got {len(songs)}")
if any(not 1 <= int(s) <= 9999 for s in songs):
    fail("line 2: a song is outside 1..9999")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
for i in range(q):
    parts = lines[2 + i].split()
    if not parts:
        fail(f"line {3 + i}: empty command")
    if parts[0] == "add":
        if len(parts) != 2 or not 1 <= int(parts[1]) <= 9999:
            fail(f"line {3 + i}: add needs one song in 1..9999")
    elif parts[0] in ("del", "next", "first"):
        if len(parts) != 1:
            fail(f"line {3 + i}: {parts[0]} takes no number")
    else:
        fail(f"line {3 + i}: unknown command {parts[0]}")
