import sys

# Plainly correct, by another route: digit i (1-based) is part of the balances of days i..n,
# so it is counted n - i + 1 times. Exact Python integers, one mod at the very end.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
deposited = sum(int(ch) for ch in s)
grand = sum(int(s[i]) * (n - i) for i in range(n))
print(deposited)
print(grand % (10 ** 9 + 7))
