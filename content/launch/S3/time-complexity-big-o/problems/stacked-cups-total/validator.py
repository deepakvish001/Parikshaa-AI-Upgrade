import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) != 1:
    fail(f"expected exactly 1 number, got {len(data)}")
n = int(data[0])
if not 1 <= n <= 2 * 10 ** 6:
    fail(f"n = {n} is outside 1..2*10^6")
