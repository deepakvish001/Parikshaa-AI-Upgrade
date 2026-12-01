# A sieve instead of trial division: mark all numbers as prime, then cross out
# every multiple of each prime. Count what is left. No flag, no break.
import sys

n = int(sys.stdin.read().split()[0])
mark = [True] * (n + 2)
mark[0] = mark[1] = False
for i in range(2, n + 1):
    if mark[i]:
        for k in range(i * i, n + 1, i):
            mark[k] = False
print(sum(1 for x in range(2, n + 1) if mark[x]))
