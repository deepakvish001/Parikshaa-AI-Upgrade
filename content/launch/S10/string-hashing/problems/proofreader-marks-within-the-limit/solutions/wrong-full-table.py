import sys


def main():
    data = sys.stdin.read().split()
    k, s, t = int(data[0]), data[1], data[2]
    n, m = len(s), len(t)
    before, last = [], []
    for i in range(n + 1):
        row = [0] * (m + 1)
        for j in range(m + 1):
            if i == 0 or j == 0:
                row[j] = i + j
                continue
            best = last[j - 1] + (s[i - 1] != t[j - 1])
            best = min(best, last[j] + 1, row[j - 1] + 1)
            if i > 1 and j > 1 and s[i - 1] == t[j - 2] and s[i - 2] == t[j - 1]:
                best = min(best, before[j - 2] + 1)
            row[j] = best
        before, last = last, row
    print(last[m] if last[m] <= k else -1)


main()
