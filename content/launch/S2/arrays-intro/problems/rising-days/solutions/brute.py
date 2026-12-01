import sys

# Brute force: first write down every day-to-day change in a list of its own,
# then count how many of the changes are bigger than 0.
data = sys.stdin.read().split()
n = int(data[0])
temps = [int(x) for x in data[1:1 + n]]
changes = []
for day in range(2, n + 1):
    changes.append(temps[day - 1] - temps[day - 2])
rising = 0
for c in changes:
    if c > 0:
        rising += 1
print(rising)
