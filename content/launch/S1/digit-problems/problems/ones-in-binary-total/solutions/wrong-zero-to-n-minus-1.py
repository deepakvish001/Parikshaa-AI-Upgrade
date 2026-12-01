import sys

data = sys.stdin.read().split()
n = int(data[0])
ones = 0
for i in range(0, n):           # counts 0 to n - 1: the 0 adds nothing, but the 1s of n itself are lost
    t = i
    while t > 0:
        ones = ones + t % 2
        t = t // 2
print(ones)
