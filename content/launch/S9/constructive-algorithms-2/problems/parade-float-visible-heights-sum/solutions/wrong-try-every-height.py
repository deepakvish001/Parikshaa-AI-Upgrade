import sys


def float_line(n, m, k):
    # Return the n heights from front to back, or [] when no line works.
    need = k - n
    low = (m - 1) * m // 2
    high = (m - 1) * (2 * n - m) // 2
    if need < low or need > high:
        return []
    seen = []
    last, rest = 0, need
    for left in range(m - 2, -1, -1):
        v = last + 1
        while v + sum(range(n - left, n)) < rest:
            v += 1
        seen.append(v)
        last, rest = v, rest - v
    seen.append(n)
    chosen = set(seen)
    line = []
    low_h = 1
    for tall in seen:
        line.append(tall)  # viz: tall
        while low_h < tall:
            if low_h not in chosen:
                line.append(low_h)  # viz: fill
            low_h += 1
    return line


def main():
    n, m, k = map(int, sys.stdin.read().split())
    line = float_line(n, m, k)
    if line:
        print(*line)
    else:
        print(-1)


main()
