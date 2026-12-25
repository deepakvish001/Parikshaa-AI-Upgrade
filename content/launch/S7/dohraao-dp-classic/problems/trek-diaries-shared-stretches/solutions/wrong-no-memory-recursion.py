import sys


def longest_shared(k, a, b):
    def go(i, j):
        if i == len(a) or j == len(b):
            return 0
        top = max(go(i + 1, j), go(i, j + 1))
        t = 0
        while i + t < len(a) and j + t < len(b) and a[i + t] == b[j + t]:
            t += 1
            if t >= k:
                top = max(top, t + go(i + t, j + t))
        return top
    return go(0, 0)


def main():
    data = sys.stdin.read().split()
    print(longest_shared(int(data[0]), data[1], data[2]))


main()
