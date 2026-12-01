import sys

# The simplest idea: for every roll number that appears anywhere, count it in both registers with list.count.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
m = int(data[1 + n])
b = [int(x) for x in data[2 + n:2 + n + m]]
for x in sorted(set(a) | set(b)):
    if a.count(x) != b.count(x):
        print("NO", x)
        break
else:
    print("YES")
