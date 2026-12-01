import sys

data = sys.stdin.read().split()
s, k = int(data[0]), int(data[1])
share = round(s / k)   # rounds 3.8 up to 4, but a child cannot get a toffee that is not there
left = s - share * k
print(share, left)
