import sys


n, p = map(int, sys.stdin.read().split())
bill = 0
run = 0
for _ in range(n):
    run += 1
    if run == 4:
        run = 0
    else:
        bill += p
print(bill)
