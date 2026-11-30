import sys


# Wrong: reads "every laddoo ends in its own box, and every split makes 2 new boxes" as 2n.
# There are n - 1 splits, so 2(n - 1) new boxes plus the first box: 2n - 1, not 2n.
def count_boxes(n):
    return 2 * n


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(count_boxes(int(data[1 + q]))) for q in range(t)))
