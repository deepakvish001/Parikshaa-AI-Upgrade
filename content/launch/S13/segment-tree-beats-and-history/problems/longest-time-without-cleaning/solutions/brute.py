import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    old = [int(c) for c in data[2]]
    cleaned = [[0] for _ in range(n)]
    for j in range(q):
        kind, t, l, r = map(int, data[3 + 4 * j:7 + 4 * j])
        if kind == 1:
            for i in range(l - 1, r):
                cleaned[i].append(t)
        else:
            total = 0
            for i in range(l - 1, r):
                minutes = cleaned[i] + [t]
                total += max([old[i]] + [b - a for a, b in zip(minutes, minutes[1:])])
            print(total)


main()
