import sys

data = sys.stdin.read().split()
n = int(data[0])   # the parcel number is already read

# yahan likho: build the reverse of n as a number with a while loop (rev = rev * 10 + n % 10); print it
