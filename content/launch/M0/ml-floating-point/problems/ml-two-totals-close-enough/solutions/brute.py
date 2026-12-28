import sys


def is_special(v):
    return v != v or v in (float("inf"), float("-inf"))


def close_pair(x, y, rtol, atol):
    if x != x or y != y:
        return 0
    if is_special(x) or is_special(y):
        return 1 if x == y else 0
    larger = abs(x) if abs(x) > abs(y) else abs(y)
    allowed = rtol * larger
    if atol > allowed:
        allowed = atol
    return 1 if abs(x - y) <= allowed else 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rtol, atol = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        a = [float(v) for v in data[at:at + n]]
        at += n
        b = [float(v) for v in data[at:at + n]]
        at += n
        print(" ".join(str(close_pair(x, y, rtol, atol)) for x, y in zip(a, b)))


main()
