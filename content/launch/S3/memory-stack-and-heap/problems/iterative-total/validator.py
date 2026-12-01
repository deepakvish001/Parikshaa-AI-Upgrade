import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) != 2:
    fail(f"expected 2 tokens (n and the digit string), got {len(data)}")
n = int(data[0])
if not 1 <= n <= 10 ** 6:
    fail(f"n = {n} is outside 1..10^6")
s = data[1]
if len(s) != n:
    fail(f"the digit string has {len(s)} characters, expected {n}")
if not all("0" <= ch <= "9" for ch in s):
    fail("the deposit string has a character that is not a digit")
