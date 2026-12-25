import sys


data = list(map(int, sys.stdin.read().split()))
n, at, k = data[0], data[1], data[2]
jump = [0] + data[3:3 + n]
gain = [0] + data[3 + n:]
total = 0
while k:
    if k & 1:
        total += gain[at]
        at = jump[at]
    gain = [gain[i] + gain[jump[i]] for i in range(n + 1)]
    jump = [jump[jump[i]] for i in range(n + 1)]
    k >>= 1
print(total)
