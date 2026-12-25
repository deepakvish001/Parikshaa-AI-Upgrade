import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    branch = data[2:2 + n]
    size = []
    inside = []
    out = []
    start = 0
    for x in branch:
        r = start
        while r < len(size) and (size[r] >= k or x in inside[r]):
            r += 1
        if r == len(size):
            size.append(0)
            inside.append(set())
        size[r] += 1
        inside[r].add(x)
        while start < len(size) and size[start] >= k:
            start += 1
        out.append(r + 1)
    print(len(size))
    print(*out)


main()
