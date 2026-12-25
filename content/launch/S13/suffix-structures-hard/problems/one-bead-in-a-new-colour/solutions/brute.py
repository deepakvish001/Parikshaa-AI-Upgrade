import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]
    best = (0, 0)
    for i in range(n):
        t = s[:i] + "#" + s[i + 1:]
        variety = 0
        for a in range(n):
            for b in range(a + 1, n + 1):
                variety += t.find(t[a:b]) == a
        best = max(best, (variety, -i))
    print(1 - best[1], best[0])


main()
