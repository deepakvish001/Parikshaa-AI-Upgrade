import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    to = [0] + data[2:n + 2]
    at = n + 2
    for _ in range(q):
        v, k = data[at], data[at + 1]
        at += 2
        total = 0
        for start in range(1, n + 1):
            path = []
            first = {}
            x = start
            while x not in first:
                first[x] = len(path)
                path.append(x)
                x = to[x]
            if k < len(path):
                end = path[k]
            else:
                head = first[x]
                end = path[head + (k - head) % (len(path) - head)]
            total += end == v
        print(total)


main()
