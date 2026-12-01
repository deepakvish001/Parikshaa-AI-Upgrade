import sys

# Bug: keeps the FIRST day where each prefix value was seen (the rule for "longest"), not the
# last. For the earliest end it finds the LONGEST stretch with total k, not the shortest.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
first = {0: 0}
pre = 0
for r in range(1, n + 1):
    pre += int(data[1 + r])
    if pre - k in first:
        print(first[pre - k] + 1, r)
        sys.exit(0)
    if pre not in first:
        first[pre] = r
print(-1)
