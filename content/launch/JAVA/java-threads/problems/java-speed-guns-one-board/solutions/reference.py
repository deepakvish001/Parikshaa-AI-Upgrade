import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, best, out = 1, 0, []
    for _ in range(data[0]):
        kind = data[p]
        p += 1
        if kind == 1:
            best = max(best, data[p])
            p += 1
        elif kind == 2:
            m = data[p]
            best = max([best] + data[p + 1:p + 1 + m])
            p += 1 + m
        else:
            best = 0
        out.append(best)
    print("\n".join(map(str, out)))


main()
