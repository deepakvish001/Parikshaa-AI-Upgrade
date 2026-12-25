import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    line = [(data[1 + i], data[1 + n + i]) for i in range(n)]
    for _ in range(60):
        changed = False
        for i in range(n - 1):
            if line[i][0] != line[i + 1][0] and line[i][1] > line[i + 1][1]:
                line[i], line[i + 1] = line[i + 1], line[i]
                changed = True
        if not changed:
            break
    print(*[x[1] for x in line])


main()
