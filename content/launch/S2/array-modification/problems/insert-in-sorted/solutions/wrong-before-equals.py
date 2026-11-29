import sys


# Wrong: shifts while a[i] >= x, so x is put BEFORE the values equal to it. The new array
# looks the same (equal values cannot be told apart), but the printed position is too small.
def insert_in_sorted(a, size, x):
    i = size - 1
    while i >= 0 and a[i] >= x:
        a[i + 1] = a[i]
        i -= 1
    a[i + 1] = x
    return i + 1


data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]] + [0]
p = insert_in_sorted(a, n, x)
sys.stdout.write(str(p + 1) + "\n" + " ".join(map(str, a)) + "\n")
