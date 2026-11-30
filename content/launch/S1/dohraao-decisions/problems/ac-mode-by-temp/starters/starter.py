import sys

data = sys.stdin.read().split()
t = int(data[0])   # room temperature is already read

# yahan likho: print COLD below 18, PLEASANT from 18 to 26, HOT above 26
