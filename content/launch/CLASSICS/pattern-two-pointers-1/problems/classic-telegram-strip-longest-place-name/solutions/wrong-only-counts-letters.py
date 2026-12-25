import sys


def main():
    data = sys.stdin.read().split()
    s, names = data[0], data[2:]
    good = [(-len(w), w) for w in names if all(w.count(c) <= s.count(c) for c in set(w))]
    print(min(good)[1] if good else "-")


main()
