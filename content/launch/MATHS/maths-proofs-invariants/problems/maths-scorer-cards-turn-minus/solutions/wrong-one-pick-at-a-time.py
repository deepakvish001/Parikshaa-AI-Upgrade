import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    turns = 0
    while True:
        for i in range(n - 1):
            if a[i] < 0:
                break
        else:
            break
        v = a[i]
        if i > 0:
            a[i - 1] += v
            a[i + 1] += v
        else:
            a[1] += 2 * v
        a[i] = -v
        turns += 1
    print(turns)
    print(*a)


main()
