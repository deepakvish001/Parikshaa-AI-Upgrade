import sys

# Mistake: replaces the best on >= instead of >. When 2 even groups have the same longest
# length, the later one wins, but the statement asks for the smallest start position.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
first = {0: -1}
bal = 0
best, start = 0, 0
for i in range(n):
    bal += 1 if s[i] == "B" else -1
    if bal in first:
        if i - first[bal] >= best and i - first[bal] > 0:
            best, start = i - first[bal], first[bal] + 2
    else:
        first[bal] = i
print(best, start)
