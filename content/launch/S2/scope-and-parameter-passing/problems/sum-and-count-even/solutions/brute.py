import sys

# Brute force: two separate passes, one for the sum and one for the even count.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = sum(a)
evens = len([x for x in a if x % 2 == 0])
print(total, evens)
