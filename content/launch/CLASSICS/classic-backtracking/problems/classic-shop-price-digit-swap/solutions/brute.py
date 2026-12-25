import sys


def main():
    s = sys.stdin.read().split()[0]
    best = s
    for i in range(len(s)):
        for j in range(i + 1, len(s)):
            t = list(s)
            t[i], t[j] = t[j], t[i]
            best = max(best, "".join(t))
    print(best)


main()
