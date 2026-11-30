import sys

data = sys.stdin.read().split()
n = int(data[0])
for i in range(1, n + 1):
    for j in range(1, n + 1):      # j from 1: prints (i, i) and every game 2 times
        print(i, j)
