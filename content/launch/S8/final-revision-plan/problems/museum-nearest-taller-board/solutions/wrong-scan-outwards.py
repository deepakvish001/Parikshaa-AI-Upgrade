import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h = data[1:]
    n = len(h)
    out = []
    for i in range(n):
        found = -1
        for d in range(1, n):
            if i - d >= 0 and h[i - d] > h[i]:
                found = i - d + 1
                break
            if i + d < n and h[i + d] > h[i]:
                found = i + d + 1
                break
        out.append(found)
    print(*out)


main()
