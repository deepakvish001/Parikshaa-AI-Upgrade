import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of entries is already read; the entries are data[1] to data[n]
total = 0          # the sum of the entries that are not negative
count = 0          # how many entries are not negative

# yahan likho: read the n entries one by one; skip a negative entry with continue; add every other entry to total and count it; print total and count
