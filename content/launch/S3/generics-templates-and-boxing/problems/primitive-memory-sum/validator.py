import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) != 4:
    fail(f"expected 4 numbers, got {len(data)}")
n, s, A, C = map(int, data)
if not 1 <= n <= 5000000:
    fail(f"n = {n} is outside 1..5 * 10^6")
if not 0 <= s <= 10 ** 9:
    fail(f"s = {s} is outside 0..10^9")
if not 1 <= A <= 10 ** 6:
    fail(f"A = {A} is outside 1..10^6")
if not 0 <= C <= 10 ** 9:
    fail(f"C = {C} is outside 0..10^9")
