import sys

sys.setrecursionlimit(20000)


# Wrong: uses strict >, so on a tie a[i] does not beat a[j] and the later index j is kept.
# The value is right, but the index is the last one with that value, not the first.
def best_index_from(a, i):
    if i == len(a) - 1:
        return i
    j = best_index_from(a, i + 1)
    if a[i] > a[j]:
        return i
    return j


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
k = best_index_from(a, 0)
print(a[k], k)
