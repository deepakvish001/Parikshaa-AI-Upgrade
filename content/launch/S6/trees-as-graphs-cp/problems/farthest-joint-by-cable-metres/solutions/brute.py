import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    rows = [data[i:i + 3] for i in range(2, len(data), 3)]
    far = {s: 0}
    while len(far) < n:
        for a, b, c in rows:
            if a in far and b not in far:
                far[b] = far[a] + c
            elif b in far and a not in far:
                far[a] = far[b] + c
    d, x = min((-far[x], x) for x in far)
    print(x, -d)


main()
