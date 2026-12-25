import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
s = data[2:2 + n]
for i in range(q):
    lo, hi = data[2 + n + 2 * i], data[3 + n + 2 * i]
    seats = [k + 1 for k in range(n) if lo <= s[k] <= hi]
    print(len(seats), seats[0] if seats else 0)
