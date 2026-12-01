import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    i = j = 0
    best = abs(a[0] - b[0])
    while i < n and j < m:
        best = min(best, abs(a[i] - b[j]))   # viz: compare
        # move the earlier bus: the later one cannot get closer to anything before it
        if a[i] < b[j]:
            i += 1
        else:
            j += 1
    print(best)


main()
