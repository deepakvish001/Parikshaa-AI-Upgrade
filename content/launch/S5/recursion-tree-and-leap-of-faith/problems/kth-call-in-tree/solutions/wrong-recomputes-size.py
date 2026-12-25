import sys

sys.setrecursionlimit(10000)

MAX_N = 85

# tree_size[m] = how many calls walk(m) makes, itself included.
# walk(0) and walk(1) are single leaves; walk(m) is itself + walk(m - 1) + walk(m - 2).
tree_size = [1, 1]
for m in range(2, MAX_N + 1):
    tree_size.append(1 + tree_size[m - 1] + tree_size[m - 2])


def size_of(m):
    return 1 if m < 2 else 1 + size_of(m - 1) + size_of(m - 2)


def kth_call(n, k):
    # Call number 1 of walk(n) is walk(n) itself.
    if k == 1:
        return n  # viz: found
    # Skip the root. Now k - 1 counts calls inside the two children.
    left = size_of(n - 1)
    if k - 1 <= left:
        # Leap of faith: the answer is call number k - 1 of walk(n - 1).
        res = kth_call(n - 1, k - 1)  # viz: left
    else:
        # The whole left subtree comes first; count past it into walk(n - 2).
        res = kth_call(n - 2, k - 1 - left)  # viz: right
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n = int(data[1 + 2 * q])
        k = int(data[2 + 2 * q])
        out.append(str(kth_call(n, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
