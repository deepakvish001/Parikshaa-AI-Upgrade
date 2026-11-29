import sys

data = sys.stdin.read().split()
striker, non_striker = int(data[0]), int(data[1])   # the 2 player IDs are already read

# yahan likho: print the 2 ends, swap them with temp, print, swap again, print
