import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    bar = data[2:2 + n]
    die = data[2 + n:2 + n + m]
    found = []
    for i in range(n - m + 1):
        depth = None
        ok = True
        for j in range(m):
            if not (bar[i + j] and die[j]):
                depth = None
            else:
                d = bar[i + j] - die[j]
                if depth is None:
                    depth = d
                elif d != depth:
                    ok = False
                    break
        if ok:
            found.append(i + 1)
    print(len(found))
    if found:
        print(*found)


main()
