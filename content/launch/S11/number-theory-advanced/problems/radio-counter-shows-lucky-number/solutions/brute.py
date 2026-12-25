import sys


def main():
    m, a, b, N = map(int, sys.stdin.read().split())
    x = 1 % m
    first = {}
    shown = []
    minute = 0
    while minute < N:
        minute += 1
        x = x * a % m
        if x in first:
            break
        first[x] = minute
        shown.append(x)
    else:
        print(shown.count(b))
        return
    start = first[x]
    length = minute - start
    total = 0
    for at, value in enumerate(shown, 1):
        if value == b:
            if at < start:
                total += 1
            else:
                total += (N - at) // length + 1
    print(total)


main()
