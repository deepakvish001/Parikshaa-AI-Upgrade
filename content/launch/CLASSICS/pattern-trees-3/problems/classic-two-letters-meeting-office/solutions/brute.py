import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    up = [0] + [int(x) for x in data[2:n + 2]]
    for k in range(q):
        a, b = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
        way = set()
        while a:
            way.add(a)
            a = up[a]
        while b and b not in way:
            b = up[b]
        print(b)


main()
