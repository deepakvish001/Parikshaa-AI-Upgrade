import sys

# Brute force: for each day, look at every earlier day and check that all of them are smaller.
data = sys.stdin.read().split()
n = int(data[0])
s = [int(t) for t in data[1:1 + n]]
days = []
for i in range(n):
    beats_all = True
    for j in range(i):
        if s[j] >= s[i]:
            beats_all = False
            break
    if beats_all:
        days.append(i + 1)
print(len(days))
print(" ".join(map(str, days)))
