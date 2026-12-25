import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    near = [[] for _ in range(n + 1)]
    at = 3
    for _ in range(m):
        a, b = data[at], data[at + 1]
        near[a].append(b)
        near[b].append(a)
        at += 2
    said = [(data[at + 2 * j], data[at + 2 * j + 1]) for j in range(k)]
    fits = []
    for start in range(1, n + 1):
        heard = {start: 0}
        line = [start]
        for x in line:
            for y in near[x]:
                if y not in heard:
                    heard[y] = heard[x] + 1
                    line.append(y)
        if all(heard.get(s) == d for s, d in said):
            fits.append(start)
    print(len(fits))
    if fits:
        print(*fits)


main()
