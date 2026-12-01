import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"-?(0|[1-9][0-9]*)")
NAME = re.compile(r"[a-z]{1,10}")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for i in range(n):
    name, score = data[1 + 2 * i], data[2 + 2 * i]
    if not NAME.fullmatch(name):
        fail(f"entry {i + 1}: name {name!r} is not 1 to 10 lowercase letters")
    if not NUM.fullmatch(score) or score == "-0":
        fail(f"entry {i + 1}: score {score!r} is not a plain integer")
    if not -2 ** 31 <= int(score) <= 2 ** 31 - 1:
        fail(f"entry {i + 1}: score {score} is outside -2^31..2^31 - 1")
