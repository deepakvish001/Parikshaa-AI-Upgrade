import sys


def main():
    s = sys.stdin.read().strip()
    n = len(s)
    total = 0
    for l in range(n):
        for r in range(l + 1, n + 1):
            t = s[:l] + s[r:]
            size = len(t)
            for k in range(1, size // 2 + 1):
                if size % k == 0 and t[:k] * (size // k) == t:
                    total += 1
                    break
    print(total)


main()
