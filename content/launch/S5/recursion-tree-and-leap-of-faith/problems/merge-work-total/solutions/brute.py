import sys

sys.setrecursionlimit(10000)


# Brute force: the plain recursion, straight from the rule. It visits every pile of the tree
# (2n - 1 calls), so it is only for small n.
def merge_work(n):
    if n == 1:
        return 0
    return n + merge_work(n // 2) + merge_work(n - n // 2)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(str(merge_work(int(data[1 + q]))))
print("\n".join(out))
