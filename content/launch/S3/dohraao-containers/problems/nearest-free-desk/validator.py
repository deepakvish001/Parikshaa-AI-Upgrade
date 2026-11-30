import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
INT = re.compile(r"[1-9]\d*")
if len(data) < 2 or not INT.fullmatch(data[0]) or not INT.fullmatch(data[1]):
    fail("the first line must be n and q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 60000:
    fail(f"q = {q} is outside 1..60000")
if len(data) != 3 + 2 * q:
    fail(f"expected {3 + 2 * q} tokens, got {len(data)}")
if len(data[2]) != n or not re.fullmatch(r"[.#]+", data[2]):
    fail(f"the sheet must be {n} characters, each . or #")
asks = 0
for k in range(q):
    op, t = data[3 + 2 * k], data[4 + 2 * k]
    if op not in ("take", "free", "near"):
        fail(f"line {k + 1}: {op!r} is not take, free or near")
    if not INT.fullmatch(t) or not 1 <= int(t) <= n:
        fail(f"line {k + 1}: {t!r} is outside 1..{n}")
    if op == "near":
        asks += 1
if asks == 0:
    fail("there is no near line")
