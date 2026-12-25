import sys


def ladle_plan(n, a, b):
    # a, b are 0-based lists. Return the list x, or None.
    c = [0] * n
    last = 0
    for i in range(n):
        last = b[i] - a[i] - last
        c[i] = last  # viz: chain
    if n % 2 == 1:
        if c[-1] % 2:
            return None
        t = c[-1] // 2
    else:
        if c[-1] != 0:
            return None
        marks = sorted(c[i] if i % 2 == 0 else -c[i] for i in range(n))
        t = min(marks, key=lambda s: sum(abs(s - other) for other in marks))
    return [c[i] - t if i % 2 == 0 else c[i] + t for i in range(n)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    x = ladle_plan(n, data[1:1 + n], data[1 + n:1 + 2 * n])
    if x is None:
        print("NO")
        return
    print("YES")
    print(*x)


main()
