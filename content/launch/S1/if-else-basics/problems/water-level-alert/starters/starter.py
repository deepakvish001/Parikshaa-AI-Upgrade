import sys

data = sys.stdin.read().split()
L, D = int(data[0]), int(data[1])   # the water level and the danger mark are already read

# yahan likho: if L is above D, print ALERT and then L - D; else print SAFE and then D - L (each on its own line)
