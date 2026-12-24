import sys


def longest_repeat(s, g):
    n = len(s)
    prev = [0] * (n + 1)
    for i in range(1, n + 1):
        cur = [0] * (n + 1)
        c = s[i - 1]
        left = 0
        for j in range(1, n + 1):
            if j - i >= g and s[j - 1] == c:
                left = prev[j - 1] + 1
            elif prev[j] > left:
                left = prev[j]
            cur[j] = left
        prev = cur  # viz: row
    return prev[n]


def main():
    s, g = sys.stdin.read().split()
    print(longest_repeat(s, int(g)))


main()
