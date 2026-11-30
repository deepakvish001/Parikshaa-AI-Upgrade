import sys


# Wrong: keeps a[i] when it differs from the next value a[i + 1]. The loop stops before
# the last box, so the last value (which has no next value) is never kept.
def remove_duplicates(a):
    write = 0
    for i in range(len(a) - 1):
        if a[i] != a[i + 1]:
            a[write] = a[i]
            write += 1
    return write


data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
m = remove_duplicates(a)
print(m)
print(" ".join(map(str, a[:m])))
