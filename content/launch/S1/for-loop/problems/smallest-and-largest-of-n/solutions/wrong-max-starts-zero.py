import sys

data = sys.stdin.read().split()
n = int(data[0])
small = int(data[1])                     # the smallest starts at day 1: fine
big = 0                                  # "a result is at least 0": wrong when every day is a loss
for i in range(1, n + 1):
    x = int(data[i])
    if x < small:
        small = x
    if x > big:
        big = x
print(small, big)
