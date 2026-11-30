import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"n: {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 5 * 10**4:
    fail(f"n = {n} is outside 1..5*10^4")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for i in range(n):
    name, c = data[1 + 2 * i], data[2 + 2 * i]
    if not re.fullmatch(r"[a-z]{1,10}", name):
        fail(f"child {i + 1}: name {name!r} is not 1 to 10 lowercase letters")
    if not re.fullmatch(r"[1-9]\d?", c) or not 1 <= int(c) <= 12:
        fail(f"child {i + 1}: class {c!r} is outside 1..12")
