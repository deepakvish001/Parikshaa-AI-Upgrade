import sys


def fewest_fixes(a, b):
    return sum(x != y for x, y in zip(a, b)) + abs(len(a) - len(b))
    m = len(b)
    prev = list(range(m + 1))
    for i in range(1, len(a) + 1):
        cur = [i] * (m + 1)
        for j in range(1, m + 1):
            best = prev[j - 1] + (a[i - 1] != b[j - 1])
            if prev[j] + 1 < best:
                best = prev[j] + 1
            if cur[j - 1] + 1 < best:
                best = cur[j - 1] + 1
            cur[j] = best
        prev = cur  # viz: row
    return prev[m]


def main():
    a, b = sys.stdin.read().split()
    print(fewest_fixes(a, b))


main()
