import sys


# Wrong: writes the answer back into a itself. The very first step sets a[0] to 0, so every
# later day subtracts 0 and the delays are printed unchanged.
def gap_from_first(a):
    n = len(a)
    for i in range(n):
        a[i] = a[i] - a[0]
    return a


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, gap_from_first(a))))
