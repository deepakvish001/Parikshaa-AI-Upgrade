import sys

t = sys.stdin.read().split()
w = [int(x) for x in t[1:]]
count = 0
for i in range(0, len(w), 2):
    part = w[i:i + 2]
    print(len(part), sum(part))
    count += 1
print(count)
