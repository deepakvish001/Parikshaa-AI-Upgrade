# For every hour, adds up all the changes from hour 1 to that hour again from scratch.
# No running total is kept, so it is slow (about n * n / 2 additions), but each line is checked on its own.
import sys

data = sys.stdin.read().split()
n = int(data[0])
changes = [int(t) for t in data[1:1 + n]]
for hour in range(1, n + 1):
    s = 0
    for k in range(hour):
        s = s + changes[k]
    print(s)
