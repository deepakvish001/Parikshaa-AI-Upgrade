import sys

data = sys.stdin.buffer.read().split()
n = int(data[0])
have = set(int(x) for x in data[1:1 + n])
# Mistake: loops over the set, so a room shared by 3 students is counted once, not 3 times.
count = 0
for x in have:
    if x + 1 in have:
        count += 1
print(count)
