import sys


def main():
    a, b, d = sys.stdin.read().split()
    d = int(d)
    prev = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            best = max(prev[j], cur[j - 1])
            if a[i - 1] == b[j - 1] and abs(i - j) <= d:
                best = max(best, prev[j - 1] + 1)
            cur[j] = best
        prev = cur
    print(prev[-1])


main()
