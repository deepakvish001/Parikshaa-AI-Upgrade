import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    i = 1
    for _ in range(data[0]):
        x, k = data[i], data[i + 1]
        i += 2
        result, calls = None, 0
        for j in range(k):
            c, v = data[i + 2 * j], data[i + 2 * j + 1]
            if result is not None:
                continue
            calls += 1
            if c == 0:
                x += v
            else:
                result = {1: f"out {v}", 2: f"runtime E{v}", 3: f"argument E{v}", 4: f"code {v}"}[c]
        i += 2 * k
        print(result if result is not None else f"total {x}", calls)


main()
