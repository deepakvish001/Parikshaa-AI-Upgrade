import sys


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:]]
    common = None

    def go(i, total, chosen):
        nonlocal common
        if i == n:
            if total == t:
                common = set(chosen) if common is None else common & set(chosen)
            return
        go(i + 1, total, chosen)
        go(i + 1, total + d[i], chosen + [i + 1])

    go(0, 0, [])
    if common is None:
        print(-1)
        return
    print(len(common))
    if common:
        print(*sorted(common))


main()
