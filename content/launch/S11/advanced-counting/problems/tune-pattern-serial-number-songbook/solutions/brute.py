import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tune = data[1:]
    names = {}
    mine = []
    for t in tune:
        if t not in names:
            names[t] = len(names) + 1
        mine.append(names[t])
    every = [([], 0)]
    for _ in range(n):
        every = [(p + [c], max(top, c)) for p, top in every for c in range(1, top + 2)]
    ordered = sorted(p for p, _ in every)
    print((ordered.index(mine) + 1) % 1000000007)


main()
