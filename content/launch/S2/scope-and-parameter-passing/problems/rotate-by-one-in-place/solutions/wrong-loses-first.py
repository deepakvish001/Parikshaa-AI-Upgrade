import sys


# Wrong: shifts everything left first and only then reads a[0] for the last box.
# By then a[0] already holds the old a[1], so the first student is lost.
def rotate_left_once(a):
    n = len(a)
    for i in range(n - 1):
        a[i] = a[i + 1]
    a[n - 1] = a[0]


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
rotate_left_once(a)
print(" ".join(map(str, a)))
