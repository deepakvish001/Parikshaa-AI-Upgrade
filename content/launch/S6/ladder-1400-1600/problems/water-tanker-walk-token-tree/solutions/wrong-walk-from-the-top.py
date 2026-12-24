import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    left, right, up = {}, {}, {a[0]: None}
    total = 0
    for i in range(1, n):
        value = a[i]
        at = a[0]
        while True:
            side = left if value < at else right
            if at not in side:
                side[at] = value
                up[value] = at
                break
            at = side[at]
        paths = []
        for start in (a[i - 1], value):
            path = []
            while start is not None:
                path.append(start)
                start = up[start]
            paths.append(path[::-1])
        common = 0
        while common < min(len(paths[0]), len(paths[1])) and paths[0][common] == paths[1][common]:
            common += 1
        total += len(paths[0]) + len(paths[1]) - 2 * common
    print(total)


main()
