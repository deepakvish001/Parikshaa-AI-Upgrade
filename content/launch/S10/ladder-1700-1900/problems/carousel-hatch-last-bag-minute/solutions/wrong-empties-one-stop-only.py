import sys


def main():
    data = sys.stdin.read().split()
    n, L, k = int(data[0]), int(data[1]), int(data[2])
    held = {}
    for x in data[3:]:
        held[int(x)] = held.get(int(x), 0) + 1
    top = max(held, key=lambda stop: (held[stop], stop))
    held[top] -= min(k, held[top])
    last = n - 1
    for stop, many in held.items():
        if many:
            last = max(last, stop + (many - 1) * L)
    print(last)


main()
