import sys

sys.setrecursionlimit(10000)


# Wrong: only a group of 0 is a leaf. A group of 1 "splits" into 0 and 0,
# so every 1 in the tree counts as 2 leaves (n = 1 alone prints 2).
def count_leaves(n):
    if n == 0:
        return 1
    return count_leaves(n // 2) + count_leaves(n // 3)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(str(count_leaves(int(data[1 + q]))))
print("\n".join(out))
