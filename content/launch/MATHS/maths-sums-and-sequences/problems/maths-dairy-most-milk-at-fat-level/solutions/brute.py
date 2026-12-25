import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[:2]
    each = []
    for i in range(n):
        each += [data[3 + 2 * i]] * data[2 + 2 * i]
    each.sort(reverse=True)
    total = 0
    best = 0
    for count, f in enumerate(each, 1):
        total += f
        if total >= t * count:
            best = count
    print(best)


main()
