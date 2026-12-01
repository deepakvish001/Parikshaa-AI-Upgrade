import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
INT = re.compile(r"-?(0|[1-9]\d*)")
M = 2 * 10**9
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, tok in (("n", data[0]), ("q", data[1])):
    if not POS.fullmatch(tok) or int(tok) > 150000:
        fail(f"{name}: {tok!r} is outside 1..150000")
n, q = int(data[0]), int(data[1])
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")


def num(tok, what):
    if not INT.fullmatch(tok) or tok == "-0" or not -M <= int(tok) <= M:
        fail(f"{what}: {tok!r} is outside -2*10^9..2*10^9")
    return int(tok)


for i in range(n):
    num(data[2 + i], f"amount {i + 1}")
for j in range(q):
    l = num(data[2 + n + 2 * j], f"query {j + 1} l")
    r = num(data[3 + n + 2 * j], f"query {j + 1} r")
    if l > r:
        fail(f"query {j + 1}: l = {l} is above r = {r}")
