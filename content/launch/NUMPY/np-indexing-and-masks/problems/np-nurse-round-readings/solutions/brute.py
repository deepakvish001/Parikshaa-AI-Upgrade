import sys


def main():
    import sys
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, k = int(next(data)), int(next(data))
        temps = [int(next(data)) for _ in range(n)]
        out = []
        for _ in range(k):
            out.append(temps[int(next(data)) - 1])
        print(*out)


main()
