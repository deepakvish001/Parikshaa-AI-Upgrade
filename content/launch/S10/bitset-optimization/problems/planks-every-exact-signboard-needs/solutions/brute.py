import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w = data[0], data[1]
    a = data[2:2 + n]
    common = None
    for mask in range(1 << n):
        if sum(a[i] for i in range(n) if mask >> i & 1) == w:
            chosen = {i + 1 for i in range(n) if mask >> i & 1}
            common = chosen if common is None else common & chosen
    if common is None:
        print(-1)
        return
    print(len(common))
    if common:
        print(*sorted(common))


main()
