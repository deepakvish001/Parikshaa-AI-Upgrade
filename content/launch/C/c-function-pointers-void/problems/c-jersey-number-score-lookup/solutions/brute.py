import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    team = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
    for want in d[2 + 2 * n:]:
        out = "none"
        for pid, runs in team:
            if pid == want:
                smaller = 0
                for other, _ in team:
                    if other < want:
                        smaller += 1
                out = "%d %d" % (runs, smaller + 1)
        print(out)


main()
