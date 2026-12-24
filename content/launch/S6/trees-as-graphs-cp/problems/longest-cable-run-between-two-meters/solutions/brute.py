import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    meters = set(data[2:2 + k])
    near = [[] for _ in range(n + 1)]
    for i in range(2 + k, len(data), 3):
        a, b, c = data[i:i + 3]
        near[a].append((b, c))
        near[b].append((a, c))
    best = 0
    for start in meters:
        stack = [(start, 0, 0)]
        while stack:
            x, before, d = stack.pop()
            if x in meters and d > best:
                best = d
            for y, c in near[x]:
                if y != before:
                    stack.append((y, x, d + c))
    print(best)


main()
