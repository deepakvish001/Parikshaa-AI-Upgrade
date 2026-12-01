import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read; the scores are int(data[1]), int(data[2]), ..., int(data[n])

# yahan likho: a for loop over i = 1 to n; read score i, keep the smallest score so far,
# and print it on its own line after every score
