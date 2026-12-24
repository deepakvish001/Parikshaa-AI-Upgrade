import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, s = data[:3]
    off = {(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)}
    far = {s: 0}
    queue = [s]
    for x in queue:
        for y in range(1, n + 1):
            if y not in far and (x, y) not in off:
                far[y] = far[x] + 1
                queue.append(y)
    top = max(far.values())
    print(top, sum(1 for d in far.values() if d == top), n - len(far))


main()
