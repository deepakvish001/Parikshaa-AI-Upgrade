import sys

data = sys.stdin.read().split()
d, s = int(data[0]), int(data[1])   # the distance in km and the speed in km/h are already read

# yahan likho: print the travel time in whole minutes, rounded to the nearest minute (a half rounds up)
