import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[1:]
    busy = set(range(1, n + 1))
    t = 0
    while True:
        after = {to[v] for v in busy}
        if len(after) == len(busy):
            break
        busy = after
        t += 1
    print(t, len(busy))


main()
