import sys


def no(reason):
    print(reason)
    sys.exit(1)


data = [int(v) for v in open(sys.argv[1]).read().split()]
n, k = data[:2]
out = open(sys.argv[3]).read().split()
if len(out) != 2 or any(not (w.isascii() and w.isdigit()) or len(w) > 10 for w in out):
    no("print exactly two whole numbers")
x, y = int(out[0]), int(out[1])
if not (1 <= x <= n and 1 <= y <= n):
    no("a number is not from 1 to n")
left = right = 1
for i in range(k):
    a, b, p, q = data[2 + 4 * i:6 + 4 * i]
    if x >= a and y >= b:
        left, right = max(left, p), max(right, q)
if (left, right) != (x, y):
    no("the button changes this setting")
sys.exit(0)
