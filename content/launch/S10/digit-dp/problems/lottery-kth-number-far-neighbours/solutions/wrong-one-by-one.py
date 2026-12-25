import sys


def walk(t, left, d):
    if left == 0:
        yield t
        return
    for c in range(10):
        if abs(int(t[-1]) - c) >= d:
            yield from walk(t + str(c), left - 1, d)


def every(d):
    length = 1
    while True:
        for c in range(1, 10):
            yield from walk(str(c), length - 1, d)
        length += 1


data = sys.stdin.read().split()
d = int(data[0])
for k in map(int, data[2:]):
    for i, t in enumerate(every(d), 1):
        if i == k:
            print(t)
            break
