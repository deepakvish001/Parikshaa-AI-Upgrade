import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, g = data[0], data[1]
    shows = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    ready = total = 0
    for s, e, f in sorted(shows, key=lambda x: x[1]):
        if s >= ready:
            total += f
            ready = e + g
    print(total)


main()
