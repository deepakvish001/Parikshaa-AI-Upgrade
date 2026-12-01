import sys

# Plainly correct: if the row is already non-decreasing, print 0 0. Otherwise try every window,
# shortest first (and leftmost first), sort a copy of just that window, and stop at the first
# window that makes the whole row non-decreasing.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]


def ok(b):
    return all(b[i] <= b[i + 1] for i in range(len(b) - 1))


if ok(a):
    print(0, 0)
else:
    done = False
    for length in range(2, n + 1):
        for l in range(0, n - length + 1):
            b = a[:l] + sorted(a[l:l + length]) + a[l + length:]
            if ok(b):
                print(l + 1, l + length)
                done = True
                break
        if done:
            break
