import sys


def count(limits, at, used):
    if at == len(limits):
        return 1
    total = 0
    for chair in range(1, limits[at] + 1):
        if chair not in used:
            used.add(chair)
            total += count(limits, at + 1, used)
            used.remove(chair)
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    print(*[count(a[:gone] + a[gone + 1 :], 0, set()) % 1000000007 for gone in range(len(a))])


main()
