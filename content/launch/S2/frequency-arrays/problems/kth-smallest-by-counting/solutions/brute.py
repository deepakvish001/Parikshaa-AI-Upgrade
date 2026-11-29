import sys

# Brute force: line the weights up from lightest to heaviest and read place k.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ks = [int(x) for x in data[2 + n:2 + n + q]]
s = sorted(a)
for k in ks:
    print(s[k - 1])
