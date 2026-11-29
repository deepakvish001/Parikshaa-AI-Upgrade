import sys

# Brute force: write down every friend's share in an array (roll order), then count
# how many friends pay each amount.
T, n = map(int, sys.stdin.read().split())
share = [T // n] * n
for i in range(T % n):
    share[i] += 1
high = share[0]
low = share[n - 1]
if high == low:
    print(f"{n} friends pay {low}")
else:
    c = 0
    for x in share:
        if x == high:
            c += 1
    print(f"{c} friends pay {high}")
    print(f"{n - c} friends pay {low}")
