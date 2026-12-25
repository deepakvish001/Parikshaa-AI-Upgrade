import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    code = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            code[a - 1] = b
            continue
        seen = {}
        for i in range(a - 1, b):
            seen[code[i]] = seen.get(code[i], 0) + 1
        found = sorted(c for c, times in seen.items() if 3 * times > b - a + 1)
        print(" ".join(map(str, found)) if found else -1)


main()
