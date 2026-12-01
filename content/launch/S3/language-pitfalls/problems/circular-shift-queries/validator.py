import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("too few lines")


def ints(i, what):
    toks = lines[i].split()
    for s in toks:
        if not INT.fullmatch(s) or s == "-0":
            fail(f"line {i + 1}: {what}: {s!r} is not an integer")
    return [int(s) for s in toks]


head = ints(0, "n and q")
if len(head) != 2:
    fail(f"line 1: expected 2 numbers, got {len(head)}")
n, q = head
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
a = ints(1, "the values")
if len(a) != n:
    fail(f"line 2: expected {n} values, got {len(a)}")
for x in a:
    if not -10**9 <= x <= 10**9:
        fail(f"line 2: value {x} is outside -10^9..10^9")
reads = 0
for i in range(2, 2 + q):
    v = ints(i, "a command")
    if not v:
        fail(f"line {i + 1}: empty command")
    if v[0] == 1:
        if len(v) != 2:
            fail(f"line {i + 1}: a scroll is 1 k, got {len(v)} numbers")
        if not -10**18 <= v[1] <= 10**18:
            fail(f"line {i + 1}: k = {v[1]} is outside -10^18..10^18")
    elif v[0] == 2:
        if len(v) != 3:
            fail(f"line {i + 1}: a change is 2 p v, got {len(v)} numbers")
        if not 1 <= v[1] <= n:
            fail(f"line {i + 1}: p = {v[1]} is outside 1..n")
        if not -10**9 <= v[2] <= 10**9:
            fail(f"line {i + 1}: v = {v[2]} is outside -10^9..10^9")
    elif v[0] == 3:
        if len(v) != 2:
            fail(f"line {i + 1}: a read is 3 p, got {len(v)} numbers")
        if not 1 <= v[1] <= n:
            fail(f"line {i + 1}: p = {v[1]} is outside 1..n")
        reads += 1
    else:
        fail(f"line {i + 1}: command type {v[0]} is not 1, 2 or 3")
if reads == 0:
    fail("there is no command of type 3")
