import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, t in (("n", data[0]), ("q", data[1])):
    if not re.fullmatch(r"[1-9]\d*", t):
        fail(f"{name}: {t!r} is not a positive integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(data) != 2 + 2 * n + q:
    fail(f"expected {2 + 2 * n + q} tokens, got {len(data)}")
NAME = re.compile(r"[a-z]{1,10}")
for i in range(n):
    nm, num = data[2 + 2 * i], data[3 + 2 * i]
    if not NAME.fullmatch(nm):
        fail(f"entry {i + 1}: name {nm!r} is not 1..10 lowercase letters")
    if not re.fullmatch(r"[6-9]\d{9}", num):
        fail(f"entry {i + 1}: number {num!r} is not 10 digits starting with 6..9")
for j in range(q):
    nm = data[2 + 2 * n + j]
    if not NAME.fullmatch(nm):
        fail(f"query {j + 1}: name {nm!r} is not 1..10 lowercase letters")
