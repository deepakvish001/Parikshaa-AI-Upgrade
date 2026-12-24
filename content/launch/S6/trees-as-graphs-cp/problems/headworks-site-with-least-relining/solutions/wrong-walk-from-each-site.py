import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    sites = data[2:2 + k]
    near = [[] for _ in range(n + 1)]
    for i in range(2 + k, len(data), 3):
        a, b, c = data[i:i + 3]
        near[a].append((b, 0))
        near[b].append((a, c))
    options = []
    for s in sites:
        total = 0
        stack = [(s, 0)]
        while stack:
            x, before = stack.pop()
            for y, c in near[x]:
                if y != before:
                    total += c
                    stack.append((y, x))
        options.append((total, s))
    total, s = min(options)
    print(s, total)


main()
