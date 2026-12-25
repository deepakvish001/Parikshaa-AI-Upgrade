import sys


def best(s):
    if len(s) <= 300:
        return min(s[:i] + s[i + 1:] for i in range(len(s)))
    for i in range(len(s) - 1):
        if s[i] > s[i + 1]:
            return s[:i] + s[i + 1:]
    return s[:-1]


def main():
    data = sys.stdin.read().split()
    for s in data[1:]:
        print(min(best(s), best(s[::-1])))


main()
