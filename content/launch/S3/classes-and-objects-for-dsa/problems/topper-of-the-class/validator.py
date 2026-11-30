import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
NAME = re.compile(r"[a-z]{1,10}")
for i in range(n):
    name, marks = data[1 + 2 * i], data[2 + 2 * i]
    if not NAME.fullmatch(name):
        fail(f"student {i + 1}: name {name!r} is not 1..10 lowercase letters")
    if not re.fullmatch(r"\d+", marks) or not 0 <= int(marks) <= 100:
        fail(f"student {i + 1}: marks {marks!r} is outside 0..100")
