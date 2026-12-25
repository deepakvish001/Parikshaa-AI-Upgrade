import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    prev = [0] * (n + 1)
    for c in s[::-1]:
        cur = [0] * (n + 1)
        for j in range(n):
            cur[j + 1] = prev[j] + 1 if c == s[j] else max(prev[j + 1], cur[j])
        prev = cur
    print(n - prev[n])


main()
