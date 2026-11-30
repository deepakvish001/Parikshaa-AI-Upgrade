import sys


# Wrong: uses the test cnt[v] == 1 for BOTH answers. A value that appears 2 or more times
# is a different value too, but this code never counts it.
def unique_counts(a):
    top = max(a)
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    distinct = 0
    once = 0
    for v in range(top + 1):
        if cnt[v] == 1:
            distinct += 1
            once += 1
    return distinct, once


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
distinct, once = unique_counts(a)
print(distinct, once)
