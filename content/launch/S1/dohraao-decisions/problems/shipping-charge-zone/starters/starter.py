import sys

data = sys.stdin.read().split()
z, g = data[0], int(data[1])   # zone letter and parcel weight in grams are already read

# yahan likho: pick the base charge with a switch on z, add 10 for every started 500 g above 500 g, or print INVALID
