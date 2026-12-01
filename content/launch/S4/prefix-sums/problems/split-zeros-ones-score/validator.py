import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) != 2:
    fail(f"expected 2 tokens (n and the belt), got {len(data)}")
if not data[0].isdigit():
    fail("n is not an integer")
n = int(data[0])
if not 2 <= n <= 500000:
    fail(f"n = {n} is outside 2..500000")
s = data[1]
if len(s) != n:
    fail(f"the belt has {len(s)} characters, expected {n}")
if set(s) - {"0", "1"}:
    fail("the belt has a character other than 0 and 1")
