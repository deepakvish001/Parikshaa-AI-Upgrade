import sys

data = sys.stdin.read().split()
a, b = data[0], data[1]   # the 2 moves (each R, P or S) are already read

# yahan likho: print FIRST if the first move wins, SECOND if the second move wins, or DRAW if both moves are the same
