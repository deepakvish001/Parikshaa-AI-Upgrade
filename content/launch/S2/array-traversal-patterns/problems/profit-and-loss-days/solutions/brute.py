import sys

# Brute force: split the days into two lists, then add each list with sum().
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
gains = [x for x in a if x > 0]
falls = [-x for x in a if x < 0]
print(sum(gains), sum(falls), sum(gains) - sum(falls))
