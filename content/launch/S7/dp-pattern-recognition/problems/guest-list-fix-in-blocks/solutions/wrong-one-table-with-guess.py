import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    r, o, e = map(int, data[2:5])
    n, m = len(s), len(t)
    prev = [(0, 0)] + [(o + e * j, 2) for j in range(1, m + 1)]
    for i in range(1, n + 1):
        cur = [(o + e * i, 1)]
        for j in range(1, m + 1):
            keep = (prev[j - 1][0] + (0 if s[i - 1] == t[j - 1] else r), 0)
            cut = (prev[j][0] + e + (0 if prev[j][1] == 1 else o), 1)
            add = (cur[j - 1][0] + e + (0 if cur[j - 1][1] == 2 else o), 2)
            cur.append(min(keep, cut, add))
        prev = cur
    print(prev[m][0])


main()
