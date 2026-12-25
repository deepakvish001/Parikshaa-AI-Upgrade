import sys


def go(a, b, i, j, f):
    if i == len(a):
        return (len(b) - j) * f
    if j == len(b):
        return (len(a) - i) * f
    return min(go(a, b, i + 1, j + 1, f) + abs(a[i] - b[j]), go(a, b, i + 1, j, f) + f, go(a, b, i, j + 1, f) + f)


def main():
    sys.setrecursionlimit(100000)
    data = [int(x) for x in sys.stdin.read().split()]
    n, f = data[0], data[2]
    print(go(data[3:3 + n], data[3 + n:], 0, 0, f))


main()
