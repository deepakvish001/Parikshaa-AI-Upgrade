import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    c = [int(x) for x in data[1:]]
    n = len(s)
    pal = [False] * n
    before = [(0, 0)] * n
    best = [(0, 0)] * n
    for j in range(n):
        if j:
            before[j] = (best[j - 1][0] + 1, best[j - 1][1] + c[j - 1])
        low = before[j]
        for i in range(j):
            pal[i] = s[i] == s[j] and (j - i < 3 or pal[i + 1])
            if pal[i]:
                low = min(low, before[i])
        pal[j] = True
        best[j] = low
    print(best[n - 1][1])


main()
