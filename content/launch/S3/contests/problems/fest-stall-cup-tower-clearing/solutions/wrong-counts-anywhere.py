import sys


def cups_left(a):
    alive = {}
    for i, v in enumerate(a):
        alive.setdefault(v, []).append(i)
        if len(alive[v]) == v:
            alive[v] = []
    return [a[i] for i in sorted(i for group in alive.values() for i in group)]


def main():
    data = sys.stdin.read().split()
    left = cups_left([int(x) for x in data[1:]])
    print(len(left))
    if left:
        print(*left)


main()
