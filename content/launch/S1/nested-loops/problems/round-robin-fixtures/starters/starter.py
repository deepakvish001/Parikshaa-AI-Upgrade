import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of teams is already read
k = int(data[1])   # the team that pulls out is already read

# yahan likho: loop i from 1 to n and j from i + 1 to n, print each match as i vs j and count it, then print the count; then loop over the pairs again, skip (continue) every match where i == k or j == k, print the others, count them in a fresh counter, and print that count
