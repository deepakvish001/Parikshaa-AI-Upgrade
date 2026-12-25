import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    for _ in range(k):
        i = a.index(max(a))
        a[i] -= 1
    print(i + 1, a[i])


main()
