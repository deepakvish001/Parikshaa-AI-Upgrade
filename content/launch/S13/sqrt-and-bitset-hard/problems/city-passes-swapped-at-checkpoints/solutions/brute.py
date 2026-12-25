import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, q = data[:3]
    gate = {}
    at = 3
    for i in range(1, n + 1):
        gate[i] = data[at:at + 3]
        at += 3
    for _ in range(q):
        if data[at] == 1:
            gate[data[at + 1]] = data[at + 2:at + 5]
            at += 5
            continue
        l, r, x = data[at + 1:at + 4]
        at += 4
        stops = 0
        for i in range(l, r + 1):
            a, b, c = gate[i]
            if a <= x <= b:
                x = c
                stops += 1
        print(x, stops)


main()
