import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 5 * 10**4:
    fail(f"n = {n} is outside 1..5*10^4")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
NAME = re.compile(r"[a-z]{1,8}")
for i in range(n):
    name, score = data[1 + 2 * i], data[2 + 2 * i]
    if not NAME.fullmatch(name):
        fail(f"entry {i + 1}: name {name!r} is not 1..8 lowercase letters")
    if not re.fullmatch(r"-?(0|[1-9]\d*)", score) or score == "-0" or not -10**9 <= int(score) <= 10**9:
        fail(f"entry {i + 1}: score {score!r} is outside -10^9..10^9")
