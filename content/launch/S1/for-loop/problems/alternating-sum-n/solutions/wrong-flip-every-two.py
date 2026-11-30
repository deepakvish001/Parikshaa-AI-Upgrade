import sys

n = int(sys.stdin.read().split()[0])
total, sign = 0, 1
for i in range(1, n + 1):
    total += sign * i
    if i % 2 == 0:               # flips only after every 2nd move: 1 + 2 - 3 - 4 + 5 + 6 ...
        sign = -sign
print(total)
