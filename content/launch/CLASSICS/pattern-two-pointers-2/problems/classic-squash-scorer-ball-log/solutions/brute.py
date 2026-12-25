import sys
import itertools


def main():
    s = sys.stdin.read().split()[0]
    parts = []
    for letter, group in itertools.groupby(s):
        k = len(list(group))
        parts.append(letter if k == 1 else letter + str(k))
    t = "".join(parts)
    print(len(t))
    print(t)


main()
