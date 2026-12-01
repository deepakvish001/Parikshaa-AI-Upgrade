import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) != 1:
    fail(f"expected exactly 1 number, got {len(data)}")
if not data[0].isdigit():
    fail(f"n = {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
