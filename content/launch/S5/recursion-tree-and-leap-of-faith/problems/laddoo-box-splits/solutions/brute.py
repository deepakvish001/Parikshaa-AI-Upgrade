import sys

sys.setrecursionlimit(10000)


# Brute force: really split the boxes. One call per box, so 2n - 1 calls: only for small n.
def count_boxes(n):
    if n == 1:
        return 1
    a = n // 2
    b = n - a
    return 1 + count_boxes(a) + count_boxes(b)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(count_boxes(int(data[1 + q]))) for q in range(t)))
