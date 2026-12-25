import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    load = [0] * n
    for a in range(n):
        for b in range(a + 1, n + 1):
            if s[a:b] == s[a:b][::-1]:
                for x in range(a, b):
                    load[x] += 1
    best = max(load)
    print(best, load.count(best))


main()
