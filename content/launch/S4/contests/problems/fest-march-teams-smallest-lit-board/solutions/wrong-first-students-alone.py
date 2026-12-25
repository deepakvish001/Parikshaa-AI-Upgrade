import sys


data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
board = last = 0
for value in a[:k - 1]:
    board |= value
for value in a[k - 1:]:
    last ^= value
print(board | last)
