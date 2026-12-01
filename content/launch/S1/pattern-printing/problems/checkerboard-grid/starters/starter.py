import sys

data = sys.stdin.read().split()
r = int(data[0])
c = int(data[1])   # the number of tile rows and the tiles in each row are already read

# yahan likho: for each row i (1 to r), print c characters with no spaces: '#' when (i + j) is even, '.' when it is odd
