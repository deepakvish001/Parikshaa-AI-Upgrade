import sys


data = sys.stdin.read().split()
h, m = int(data[0]), int(data[1])
total = m
for _ in range(h):
    total += 60
print("Rain: " + str(total) + " minutes")
