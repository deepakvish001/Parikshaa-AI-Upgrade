import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    start = tuple((data[1 + i], data[1 + n + i]) for i in range(n))
    seen = {start}
    stack = [start]
    best = [x[1] for x in start]
    while stack:
        line = stack.pop()
        best = min(best, [x[1] for x in line])
        for i in range(n - 1):
            if line[i][0] != line[i + 1][0]:
                nxt = line[:i] + (line[i + 1], line[i]) + line[i + 2 :]
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
    print(*best)


main()
