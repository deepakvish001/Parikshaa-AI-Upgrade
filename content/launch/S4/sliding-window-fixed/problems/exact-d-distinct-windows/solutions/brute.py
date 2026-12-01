import sys

# Plainly correct: for every window of k songs, build the set of its songs and compare its size to d.
data = sys.stdin.read().split()
n, k, d = int(data[0]), int(data[1]), int(data[2])
a = data[3:3 + n]
good = 0
for s in range(n - k + 1):
    if len(set(a[s:s + k])) == d:
        good += 1
print(good)
