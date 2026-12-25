import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    seen = set()
    for x in data[2:]:
        seen |= {x & y for y in seen}
        seen.add(x)
    print(len(seen))


main()
