import sys


def float_line(n, m, k):
    # Return the n heights from front to back, or [] when no line works.
    need = k - n
    low = (m - 1) * m // 2
    high = (m - 1) * (2 * n - m) // 2
    if need < low or need > high:
        return []
    seen = list(range(1, m))
    extra = need - low
    if extra > 0:
        q, r = divmod(extra, m - 1)
        seen = [v + q + (1 if j >= m - 1 - r else 0) for j, v in enumerate(seen)]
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
