import sys


def same_run(a, b):
    best, start = 0, 0
    prev = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            cur[j] = max(prev[j], cur[j - 1])
            if a[i - 1] == b[j - 1]:
                cur[j] = prev[j - 1] + 1  # viz: match
                if cur[j] > best:
                    best, start = cur[j], i - cur[j] + 1
        prev = cur
    return best, start


def main():
    a, b = sys.stdin.read().split()
    print(*same_run(a, b))


main()
