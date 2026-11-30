import sys

# Brute force: for every scan, walk the whole log again and count that badge. Print the first one seen once.
data = sys.stdin.read().split()
n = int(data[0])
ids = [int(x) for x in data[1:1 + n]]
for k in range(n):
    times = 0
    for j in range(n):
        if ids[j] == ids[k]:
            times += 1
    if times == 1:
        print(ids[k])
        break
