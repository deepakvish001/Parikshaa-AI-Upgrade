import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of days is already read; the results are data[1] to data[n]

# yahan likho: read the n numbers one by one in a loop; keep the best sum of a block that ends today and the best sum so far (both 64-bit); print the best sum
