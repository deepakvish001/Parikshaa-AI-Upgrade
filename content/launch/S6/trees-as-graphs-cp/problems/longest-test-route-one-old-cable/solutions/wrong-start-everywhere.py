import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for i in range(1, len(data), 4):
        a, b, c, old = data[i:i + 4]
        near[a].append((b, c, old))
        near[b].append((a, c, old))
    best = 0
    for start in range(1, n + 1):
        stack = [(start, 0, 0, 0)]
        while stack:
            x, before, d, used = stack.pop()
            best = max(best, d)
            for y, c, old in near[x]:
                if y != before and used + old <= 1:
                    stack.append((y, x, d + c, used + old))
    print(best)


main()
