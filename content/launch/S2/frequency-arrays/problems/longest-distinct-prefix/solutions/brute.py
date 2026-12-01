import sys

# Brute force: for each next song, search the songs before it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
length = n
for i in range(n):
    if a[i] in a[:i]:
        length = i
        break
print(length)
