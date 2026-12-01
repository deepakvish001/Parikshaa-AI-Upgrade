import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or m")
n, m = int(data[0]), int(data[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= m <= 50000:
    fail(f"m = {m} is outside 1..50000")
if len(data) != 2 + 2 * n + 2 * m:
    fail(f"expected {2 + 2 * n + 2 * m} numbers, got {len(data)}")
for i in range(n + m):
    who = f"room {i + 1}" if i < n else f"family {i - n + 1}"
    money, people = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    if not 1 <= money <= 10**9:
        fail(f"{who}: price or budget {money} is outside 1..10^9")
    if not 1 <= people <= 1000:
        fail(f"{who}: seats or size {people} is outside 1..1000")
