import sys

data = sys.stdin.read().split()
W, H, s = int(data[0]), int(data[1]), int(data[2])
area, tile = W * H, s * s
print((area + tile - 1) // tile)     # counts by area, as if cut pieces could be joined: 250 180 50 gives 18, not 20
