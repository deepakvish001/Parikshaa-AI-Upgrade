import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    found = [0]
    for w in data[1:]:
        found = [d + s for d in found for s in (-w, 0, w)]
    print(len({d for d in found if d > 0}))


main()
