import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    to = [0] + data[2:n + 2]
    for k in data[n + 2:]:
        live = set(range(1, n + 1))
        for _ in range(min(k, n)):
            live = {to[x] for x in live}
        print(len(live))


main()
