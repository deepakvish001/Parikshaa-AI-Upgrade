import sys

data = sys.stdin.read().split()
o, c, t = int(data[0]), int(data[1]), int(data[2])   # opening hour, closing hour and the hour now are already read

# yahan likho: decide if the shop is open at hour t (remember shops that close after midnight); print OPEN or CLOSED
