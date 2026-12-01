import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 3:
    fail("line 1: expected n, W and F")
n, cap, need = map(int, head)
if not 1 <= n <= 20:
    fail(f"n = {n} is outside 1..20")
if not 1 <= cap <= 2 * 10**10:
    fail(f"W = {cap} is outside 1..2*10^10")
if not 0 <= need <= 2 * 10**7:
    fail(f"F = {need} is outside 0..2*10^7")
s = list(map(int, lines[1].split(" ")))
f = list(map(int, lines[2].split(" ")))
if len(s) != n or len(f) != n:
    fail("lines 2 and 3 must have n numbers each")
for x in s:
    if not 1 <= x <= 10**9:
        fail(f"size {x} is outside 1..10^9")
for x in f:
    if not 0 <= x <= 10**6:
        fail(f"fun {x} is outside 0..10^6")
