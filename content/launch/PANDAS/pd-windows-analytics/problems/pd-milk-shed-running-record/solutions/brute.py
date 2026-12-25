import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        running = 0
        top = 0
        total = 0
        for i in range(n):
            total += a[i]
            if i >= k:
                total -= a[i - k]
            top = max(top, a[i])
            print("%.4f %d" % (total / min(i + 1, k), top))


main()
