import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t = data[1:]
    best = None
    for i in range(n):
        for j in range(i + 1, n):
            if t[i] == t[j]:
                key = (j - i, i)
                if best is None or key < best:
                    best = key
    if best is None:
        print(-1, -1)
    else:
        print(best[0], t[best[1]])


main()
