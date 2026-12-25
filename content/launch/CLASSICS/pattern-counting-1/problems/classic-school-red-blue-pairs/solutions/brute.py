import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q = data[0], data[1], data[2]
    red = data[3:3 + n]
    blue = data[3 + n:3 + n + m]
    at = 3 + n + m
    for _ in range(q):
        if data[at] == 1:
            blue[data[at + 1] - 1] += data[at + 2]
            at += 3
        else:
            t = data[at + 1]
            at += 2
            total = 0
            for r in red:
                for b in blue:
                    if r + b == t:
                        total += 1
            print(total)


main()
