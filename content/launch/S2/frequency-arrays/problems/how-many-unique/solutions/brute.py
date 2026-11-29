import sys

# Brute force: for every value, count it again over the whole list.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
different = []
for x in a:
    if x not in different:
        different.append(x)
once = 0
for v in different:
    if a.count(v) == 1:
        once += 1
print(len(different), once)
