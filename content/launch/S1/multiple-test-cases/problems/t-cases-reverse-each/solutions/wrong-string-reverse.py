import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(1, t + 1):
    print(data[i][::-1])          # reverses the text but keeps the leading zeros: 1200 -> 0021
