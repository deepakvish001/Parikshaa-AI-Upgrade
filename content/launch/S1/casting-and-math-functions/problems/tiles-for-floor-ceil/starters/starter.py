import sys

data = sys.stdin.read().split()
W, H, s = int(data[0]), int(data[1]), int(data[2])   # the floor sizes and the tile side are already read

# yahan likho: count the tiles along W and along H (rounded up), multiply them, and print the total
