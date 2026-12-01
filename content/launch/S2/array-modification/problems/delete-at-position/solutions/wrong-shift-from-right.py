import sys


# Wrong: shifts left starting from the RIGHT end. a[size - 2] = a[size - 1] overwrites a fare
# before it has moved, and that copy moves on, so the last fare fills every box from the hole on.
def delete_at(a, size, p):
    pos = p - 1
    for i in range(size - 2, pos - 1, -1):
        a[i] = a[i + 1]
    return size - 1


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
p = int(data[1 + n])
new_size = delete_at(a, n, p)
print(" ".join(map(str, a[:new_size])))
