import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    color = list(range(n))
    fresh = n
    at = 2
    for _ in range(q):
        if data[at] == 1:
            a, b = color[data[at + 1] - 1], color[data[at + 2] - 1]
            at += 3
            for i in range(n):
                if color[i] == b:
                    color[i] = a
        else:
            x = data[at + 1] - 1
            at += 2
            if color.count(color[x]) > 1:
                color[x] = fresh
                fresh += 1
        changes = sum(color[i] != color[i - 1] for i in range(n))
        print(max(1, changes))


main()
