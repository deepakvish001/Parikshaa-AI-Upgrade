import sys

sys.setrecursionlimit(10000)


# Wrong: treats both halves as n // 2 ("the two halves are the same size"), so there is only
# one call per level and it is fast. For odd n the bigger half is n // 2 + 1, and its extra
# sheet (and all the merging it causes) is lost.
def merge_work(n):
    if n == 1:
        return 0
    return n + 2 * merge_work(n // 2)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(str(merge_work(int(data[1 + q]))))
print("\n".join(out))
