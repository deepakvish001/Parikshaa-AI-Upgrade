import sys


def float_line(n, m, k):
    # Return the n heights from front to back, or [] when no line works.
    need = k - n
    low = (m - 1) * m // 2
    high = (m - 1) * (2 * n - m) // 2
    if need < low or (m == 1 and need > 0):
        return []
    seen = list(range(1, m))
    extra = need - low
    i = m - 2
    while extra > 0:
        step = min(extra, n - m) if i >= 0 and n > m else extra
        i = max(i, 0)
        if m == 1:
            break
        seen[i] += step
        extra -= step
        i -= 1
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
