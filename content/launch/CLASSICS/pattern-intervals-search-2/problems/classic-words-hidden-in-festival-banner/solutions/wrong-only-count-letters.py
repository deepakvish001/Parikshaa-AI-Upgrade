import sys
from collections import Counter


def main():
    data = sys.stdin.read().split()
    have = Counter(data[0])
    print("".join("N" if Counter(w) - have else "Y" for w in data[2:]))


main()
