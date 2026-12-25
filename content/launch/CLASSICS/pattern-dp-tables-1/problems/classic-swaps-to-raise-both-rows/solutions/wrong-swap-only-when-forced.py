import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    b = [int(x) for x in data[n + 1:]]
    x, y, used = a[0], b[0], 0
    for i in range(1, n):
        if a[i] > x and b[i] > y:
            x, y = a[i], b[i]
        elif b[i] > x and a[i] > y:
            x, y, used = b[i], a[i], used + 1
        else:
            print(-1)
            return
    print(used)


main()
