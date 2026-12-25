import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    h = [0] * (n + 1)
    near = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        h[i] = int(data[3 * i - 1])
        for child in (int(data[3 * i]), int(data[3 * i + 1])):
            if child:
                near[i].append(child)
                near[child].append(i)
    best = 1
    for start in range(1, n + 1):
        stack = [(start, 1)]
        while stack:
            at, length = stack.pop()
            best = max(best, length)
            for to in near[at]:
                if 1 <= h[to] - h[at] <= d:
                    stack.append((to, length + 1))
    print(best)


main()
