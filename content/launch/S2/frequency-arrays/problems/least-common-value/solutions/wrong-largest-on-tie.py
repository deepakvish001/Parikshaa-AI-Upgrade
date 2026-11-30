import sys

MAXV = 1000


# Wrong: uses <= instead of <. Walking up, every later number with the same smallest count
# replaces the earlier one, so on a tie it returns the LARGEST number, not the smallest.
def least_common(a):
    cnt = [0] * (MAXV + 1)
    for x in a:
        cnt[x] += 1
    best = 0
    best_count = len(a) + 1
    for v in range(1, MAXV + 1):
        if cnt[v] > 0 and cnt[v] <= best_count:
            best = v
            best_count = cnt[v]
    return best


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(least_common(a))
