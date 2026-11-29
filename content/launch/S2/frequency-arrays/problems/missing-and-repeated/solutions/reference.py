import sys


def repeated_and_missing(a):
    n = len(a)
    # Values are 1..n, so we need n + 1 boxes: box n must exist. Box 0 stays unused.
    cnt = [0] * (n + 1)
    for i in range(n):
        x = a[i]
        cnt[x] += 1  # viz: add
    # The box with 2 is the repeated roll number, the box with 0 is the missing one.
    repeated = 0
    missing = 0
    for v in range(1, n + 1):
        if cnt[v] == 2:
            repeated = v  # viz: twice
        elif cnt[v] == 0:
            missing = v  # viz: zero
    return repeated, missing


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    repeated, missing = repeated_and_missing(a)
    sys.stdout.write(str(repeated) + " " + str(missing) + "\n")


main()
