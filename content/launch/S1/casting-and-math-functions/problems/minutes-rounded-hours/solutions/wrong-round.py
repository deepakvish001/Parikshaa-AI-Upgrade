import sys

data = sys.stdin.read().split()
m = int(data[0])
print(round(m / 60))     # Python's round sends halves to the even number: 2.5 becomes 2, not 3
