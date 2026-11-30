import sys


# Wrong: sends a[i] to box (i + k) % n, which moves every student k places DOWN the list.
# That is a rotation to the right, the opposite of what the days do.
def rotate_left(a, k):
    n = len(a)
    k = k % n
    b = [0] * n
    for i in range(n):
        b[(i + k) % n] = a[i]
    return b


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print(" ".join(map(str, rotate_left(a, k))))
