import sys


def main():
    sys.setrecursionlimit(300000)
    data = sys.stdin.read().split()
    n, k, c = int(data[0]), int(data[1]), int(data[2])
    t = [int(x) for x in data[3:]]

    def go(start):
        if start == n:
            return 0
        best = 10**12
        for end in range(start + 1, min(start + k, n) + 1):
            best = min(best, c + max(t[start:end]) + go(end))
        return best

    print(go(0))


main()
