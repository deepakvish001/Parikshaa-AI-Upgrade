import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = data[2:2 + n]
    at = 2 + n
    out = []
    for _ in range(q):
        l, r = data[at] - 1, data[at + 1]
        at += 2
        found = 0
        for i in range(l, r):
            highest = 0
            for j in range(i + 1, r):
                if highest < h[i] and highest < h[j]:
                    found += 1
                highest = max(highest, h[j])
                if highest >= h[i]:
                    break
        out.append(found)
    print(*out)


main()
