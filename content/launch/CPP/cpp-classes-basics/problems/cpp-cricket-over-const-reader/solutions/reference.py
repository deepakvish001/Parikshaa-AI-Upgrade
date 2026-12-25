import sys


def show(balls):
    six = balls[:6]
    total = sum(six)
    mark = "M" if len(six) == 6 and total == 0 else "-"
    print(len(six), total, sum(1 for b in six if b in (4, 6)), mark)


def main():
    it = iter(map(int, sys.stdin.read().split()))
    n, q = next(it), next(it)
    overs = [[] for _ in range(n)]
    for _ in range(q):
        kind, i = next(it), next(it)
        if kind == 1:
            overs[i - 1].append(next(it))
        else:
            show(overs[i - 1])
    for o in overs:
        show(o)


main()
