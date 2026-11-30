import sys

sys.setrecursionlimit(20000)


# Wrong: stops when i + 1 >= j, one pair too early. For an even n the two middle
# values are never swapped (for n = 2 nothing is swapped at all).
def reverse_from(a, i):
    j = len(a) - 1 - i
    if i + 1 >= j:
        return
    a[i], a[j] = a[j], a[i]
    reverse_from(a, i + 1)


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
reverse_from(a, 0)
print(" ".join(map(str, a)))
