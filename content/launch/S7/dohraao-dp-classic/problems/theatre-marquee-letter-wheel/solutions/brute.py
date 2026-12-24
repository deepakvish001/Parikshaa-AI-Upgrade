import sys


def main():
    sys.setrecursionlimit(100000)
    data = sys.stdin.read().split()
    K, a, b = int(data[0]), data[1], data[2]
    def turn(x, y):
        d = abs(ord(x) - ord(y))
        return min(d, 26 - d)
    def go(i, j):
        if i == 0:
            return j * K
        if j == 0:
            return i * K
        return min(go(i - 1, j) + K, go(i, j - 1) + K, go(i - 1, j - 1) + turn(a[i - 1], b[j - 1]))
    print(go(len(a), len(b)))


main()
