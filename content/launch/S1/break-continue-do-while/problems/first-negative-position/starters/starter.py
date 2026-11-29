import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read; the results are int(data[1]), int(data[2]), ..., int(data[n])

# yahan likho: pos = -1; loop day = 1 to n and read x; at the first x < 0 save pos = day and break; after the loop print pos
