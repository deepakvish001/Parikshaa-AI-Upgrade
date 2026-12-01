import sys

data = sys.stdin.read().split()
o, t = int(data[0]), int(data[1])
print(int(o / t * 100))       # decimals are not exact: 29 / 100 * 100 is 28.999999999999996, so this prints 28
