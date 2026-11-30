import sys


# Wrong (too slow): for every day it adds up all the days from day 1 again.
# That is 1 + 2 + ... + n additions, about n * n / 2: for n = 10^5 it is 5 * 10^9 steps.
def running_totals(a):
    n = len(a)
    r = [0] * n
    for i in range(n):
        s = 0
        for j in range(i + 1):
            s += a[j]
        r[i] = s
    return r


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
sys.stdout.write(" ".join(map(str, running_totals(a))) + "\n")
