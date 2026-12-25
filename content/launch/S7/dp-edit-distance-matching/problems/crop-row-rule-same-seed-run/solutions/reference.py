import sys


def follows_plan(p, s):
    m = len(s)
    row = [True] + [False] * m
    for c in p:
        new = [False] * (m + 1)
        if c == "*":
            new[0] = row[0]
            run = False
            for j in range(1, m + 1):
                run = row[j - 1] or (run and j > 1 and s[j - 1] == s[j - 2])
                new[j] = row[j] or run
        else:
            for j in range(1, m + 1):
                new[j] = row[j - 1] and (c == "?" or c == s[j - 1])
        row = new
        covered = sum(row)  # viz: mark
    return row[m]


def main():
    p, s = sys.stdin.read().split()
    print("YES" if follows_plan(p, s) else "NO")


main()
