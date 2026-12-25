import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, q = int(data[0]), int(data[1]), int(data[2])
    cycle = [int(data[3 + i % k]) for i in range(n)]
    at = 3 + k
    for _ in range(q):
        if data[at] == b"2":
            cycle[int(data[at + 1]) - 1] = int(data[at + 2])
            at += 3
            continue
        kind, l, r, value = (int(x) for x in data[at:at + 4])
        at += 4
        if kind == 1:
            for i in range(l - 1, r):
                if cycle[i] > value:
                    cycle[i] = value
        else:
            tick = 0
            for i in range(l - 1, r):
                a, b = tick, cycle[i] + value
                while b:
                    a, b = b, a % b
                tick = a
            print(tick)


main()
