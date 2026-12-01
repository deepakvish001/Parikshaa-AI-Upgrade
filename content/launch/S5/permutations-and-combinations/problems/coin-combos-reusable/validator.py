import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]* [1-9][0-9]*", lines[0]):
    fail("line 1: expected 'm k'")
m, k = map(int, lines[0].split())
if not 1 <= m <= 10:
    fail(f"m = {m} is outside 1..10")
if not 1 <= k <= 60:
    fail(f"k = {k} is outside 1..60")
parts = lines[1].split(" ")
if len(parts) != m:
    fail(f"line 2: expected {m} coins, got {len(parts)}")
coins = []
for p in parts:
    if not re.fullmatch(r"[1-9][0-9]*", p) or not 1 <= int(p) <= 50:
        fail(f"coin {p} is outside 1..50")
    coins.append(int(p))
if len(set(coins)) != m:
    fail("coin values are not distinct")
ways = [1] + [0] * k
for c in coins:
    for s in range(c, k + 1):
        ways[s] += ways[s - c]
if ways[k] > 6000:
    fail(f"{ways[k]} combinations, more than 6000")
