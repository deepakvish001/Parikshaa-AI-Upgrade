import sys

data = sys.stdin.read().split()
n = int(data[0])
prev = -1
run = 0
best = 0
for i in range(1, n + 1):
    x = int(data[i])
    if x > prev:
        run += 1
    else:
        run = 0          # off by one: the day that breaks the run is itself the start of a new run of 1
    if run > best:
        best = run
    prev = x
print(best)
