import sys

data = sys.stdin.read().split()
a, k = int(data[0]), int(data[1])   # the grams of sugar and the size of one packet are already read

# yahan likho: if k divides a exactly (nothing left over), print YES, else print NO
