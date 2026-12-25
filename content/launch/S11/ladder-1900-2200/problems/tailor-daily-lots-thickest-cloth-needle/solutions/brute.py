import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, R = data[:3]
    a = data[3:]

    def best(start):
        if start == n:
            return 0
        result = None
        for end in range(start + L, min(n, start + R) + 1):
            rest = best(end)
            if rest is not None:
                value = max(a[start:end]) + rest
                if result is None or value < result:
                    result = value
        return result

    value = best(0)
    print(-1 if value is None else value)


main()
