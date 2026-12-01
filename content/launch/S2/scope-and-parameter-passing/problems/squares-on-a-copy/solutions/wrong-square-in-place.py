import sys


# Wrong: writes the squares into a itself and returns it. a is the caller's list,
# so the third line prints the squares instead of the original readings.
def squared_copy(a):
    for i in range(len(a)):
        a[i] = a[i] * a[i]
    return a


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
lines = [" ".join(map(str, a))]
b = squared_copy(a)
lines.append(" ".join(map(str, b)))
lines.append(" ".join(map(str, a)))
print("\n".join(lines))
