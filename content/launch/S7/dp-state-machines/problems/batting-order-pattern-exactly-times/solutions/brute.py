import sys
from itertools import product

data = sys.stdin.read().split()
n, k, p = int(data[0]), int(data[1]), data[2]
good = 0
for order in product("LR", repeat=n):
    text = "".join(order)
    times = sum(text.startswith(p, i) for i in range(n))
    if times == k:
        good += 1
print(good % 1000000007)
