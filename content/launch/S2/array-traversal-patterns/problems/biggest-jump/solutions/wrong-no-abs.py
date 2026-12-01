import sys


# Wrong: uses a[i] - a[i - 1] without taking its size. A drop gives a negative number, which never
# beats best, so only the rises are looked at.
def biggest_jump(a):
    best = 0
    for i in range(1, len(a)):
        d = a[i] - a[i - 1]
        if d > best:
            best = d
    return best


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(biggest_jump(a))
