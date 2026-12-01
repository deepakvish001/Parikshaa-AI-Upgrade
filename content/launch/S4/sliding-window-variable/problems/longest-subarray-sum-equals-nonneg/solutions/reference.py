import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    best = -1   # length of the longest block with total exactly S; -1 = none yet
    l = 0       # the window is a[l..r]
    s = 0       # s = a[l] + ... + a[r]
    for r in range(n):
        s += a[r]
        while s > S:   # too much: drop days from the left, but only while the total is over S
            s -= a[l]
            l += 1
        if s == S and l <= r and r - l + 1 > best:
            best = r - l + 1   # viz: match
        size = r - l + 1   # viz: window
    sys.stdout.write(str(best) + "\n")


main()
