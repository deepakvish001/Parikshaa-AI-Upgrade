import sys


def insert_at(a, size, p, x):
    for i in range(size, p - 1, -1):
        a[i] = a[i - 1]
    a[p - 1] = x
    return size + 1


# Wrong: shifts the values left but returns the old size, so after "D p" the last box
# is still counted and its old value is printed twice.
def delete_at(a, size, p):
    for i in range(p - 1, size - 1):
        a[i] = a[i + 1]
    return size


def reverse_shelf(a, size):
    left, right = 0, size - 1
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1


data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [0] * (n + q)
for i in range(n):
    a[i] = int(data[2 + i])
size = n
pos = 2 + n
for _ in range(q):
    op = data[pos]
    if op == "I":
        size = insert_at(a, size, int(data[pos + 1]), int(data[pos + 2]))
        pos += 3
    elif op == "D":
        size = delete_at(a, size, int(data[pos + 1]))
        pos += 2
    else:
        reverse_shelf(a, size)
        pos += 1
print(" ".join(map(str, a[:size])))
