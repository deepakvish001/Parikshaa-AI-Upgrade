import sys

sys.setrecursionlimit(10000)

tree_size = [1, 1]
for m in range(2, 86):
    tree_size.append(1 + tree_size[m - 1] + tree_size[m - 2])


# Wrong: it forgets that call number 1 is the root itself. It compares k (not k - 1)
# with the left subtree and passes k on unchanged, so every step down is off by one.
def kth_call(n, k):
    if n < 2 or k == 1:
        return n
    left = tree_size[n - 1]
    if k <= left:
        return kth_call(n - 1, k)
    return kth_call(n - 2, k - left)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + 2 * q])
    k = int(data[2 + 2 * q])
    out.append(str(kth_call(n, k)))
print("\n".join(out))
