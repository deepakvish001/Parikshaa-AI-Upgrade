import sys

data = sys.stdin.read().split()
C, a, b = int(data[0]), int(data[1]), int(data[2])   # the capacity, the inflow and the outflow are already read

# yahan likho: print the whole minutes to fill the tank, then that time as h:mm (mm with 2 digits)
