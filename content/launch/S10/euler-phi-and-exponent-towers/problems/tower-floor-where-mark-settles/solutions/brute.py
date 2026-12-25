import sys


def cycle(a, m):
    seen = {}
    x, i = 1 % m, 0
    while x not in seen:
        seen[x] = i
        x = x * a % m
        i += 1
    return seen[x], i - seen[x]


def capped(a, h, cap):
    value = 1
    for _ in range(h):
        if a == 1:
            return 1
        power, i = 1, 0
        while i < value and power < cap:
            power *= a
            i += 1
        value = min(power, cap)
    return value


def mark(a, h, m):
    if m == 1:
        return 0
    if h == 0:
        return 1
    start, length = cycle(a, m)
    exponent = capped(a, h - 1, start + length)
    if exponent >= start + length:
        exponent = start + (mark(a, h - 1, length) - start) % length
    return pow(a, exponent, m)


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        a, m = int(data[2 * t + 1]), int(data[2 * t + 2])
        marks = [mark(a, h, m) for h in range(1, 41)]
        h = 40
        while h > 1 and marks[h - 2] == marks[39]:
            h -= 1
        print(h, marks[39])


main()
