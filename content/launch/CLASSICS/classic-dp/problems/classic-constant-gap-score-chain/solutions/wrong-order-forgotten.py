import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    d, a = data[1], data[2:]
    if d == 0:
        print(max(Counter(a).values()))
        return
    seen = set(a)
    best = 1
    for x in seen:
        if x - d not in seen:
            size = 1
            while x + size * d in seen:
                size += 1
            best = max(best, size)
    print(best)


from collections import Counter

main()
