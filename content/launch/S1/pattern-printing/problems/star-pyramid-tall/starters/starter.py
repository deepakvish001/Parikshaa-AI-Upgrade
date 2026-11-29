import sys

data = sys.stdin.read().split()
n = int(data[0])   # the height of the pyramid is already read

# yahan likho: print n rows; row i has n - i spaces and then 2 * i - 1 stars, and nothing after the last star
