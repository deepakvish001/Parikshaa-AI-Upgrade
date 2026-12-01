import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(t):
    n, a, b = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    print((n // 3) * b + (n % 3) * a)   # always buys packs, even when 3 single pens are cheaper than a pack
