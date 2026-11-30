import sys

# Brute force: for every stamp number in the list, count it over the whole list.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = a[0]
for x in a:
    if a.count(x) < a.count(best) or (a.count(x) == a.count(best) and x < best):
        best = x
print(best)
