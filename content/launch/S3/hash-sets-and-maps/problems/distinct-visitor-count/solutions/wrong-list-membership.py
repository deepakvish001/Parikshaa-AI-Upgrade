import sys

# Bug (speed): keeps the ids in a list. "v not in seen" walks the whole list every time, so
# with 10^5 different ids this is about 5 * 10^9 comparisons. A set does the same check in O(1).
data = sys.stdin.buffer.read().split()
n = int(data[0])
seen = []
for i in range(1, n + 1):
    v = int(data[i])
    if v not in seen:
        seen.append(v)
print(len(seen))
