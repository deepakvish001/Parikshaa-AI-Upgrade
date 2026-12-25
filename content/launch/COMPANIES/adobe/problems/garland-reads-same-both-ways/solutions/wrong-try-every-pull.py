import sys


def main():
    s = sys.stdin.readline().strip()
    best = [-1]

    def go(i, kept, pulled, last_pulled):
        if i == len(s):
            if kept == kept[::-1] and (best[0] < 0 or pulled < best[0]):
                best[0] = pulled
            return
        go(i + 1, kept + s[i], pulled, False)
        if not last_pulled:
            go(i + 1, kept, pulled + 1, True)

    sys.setrecursionlimit(10000)
    go(0, "", 0, False)
    print(best[0])


main()
