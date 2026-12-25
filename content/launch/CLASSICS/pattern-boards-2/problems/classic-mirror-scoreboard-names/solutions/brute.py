import sys
import itertools


def main():
    s = sys.stdin.read().strip()
    found = set()
    for p in itertools.permutations(s):
        if p == p[::-1]:
            found.add("".join(p))
    if not found:
        print("none")
    for word in sorted(found):
        print(word)


main()
