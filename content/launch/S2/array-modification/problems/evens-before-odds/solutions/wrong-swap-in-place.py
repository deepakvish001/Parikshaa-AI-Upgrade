import sys


# Wrong: moves the even values to the front in place by swapping. The evens keep their
# order, but each swap throws an odd value to the back, so the odds get mixed up.
def evens_first(a):
    w = 0
    for i in range(len(a)):
        if a[i] % 2 == 0:
            a[w], a[i] = a[i], a[w]
            w += 1
    return a


data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
print(" ".join(map(str, evens_first(a))))
