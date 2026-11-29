import sys

data = sys.stdin.read().split()
L = int(data[0])   # the length of the fence in metres is already read
g = int(data[1])   # the gap between two posts is already read

# yahan likho: a loop over the positions 0, g, 2g, ..., L that counts the posts; print the count
