import sys

# Brute force: find the biggest and the smallest age, then search for the first person with each.
data = sys.stdin.read().split()
n = int(data[0])
names = [data[1 + 2 * k] for k in range(n)]
ages = [int(data[2 + 2 * k]) for k in range(n)]
print(names[ages.index(max(ages))])
print(names[ages.index(min(ages))])
