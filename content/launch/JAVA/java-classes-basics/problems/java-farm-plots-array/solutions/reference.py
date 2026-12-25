import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    plot = [-1] * n
    out = []
    for _ in range(q):
        op = next(data)
        if op == 1:
            l, r, d = next(data), next(data), next(data)
            made = 0
            for k in range(l - 1, r):
                if plot[k] < 0:
                    plot[k] = d
                    made += 1
            out.append(made)
        elif op == 2:
            i, w = next(data) - 1, next(data)
            if plot[i] >= 0:
                plot[i] = max(0, plot[i] - w)
            out.append(plot[i])
        elif op == 3:
            i, j = next(data) - 1, next(data) - 1
            plot[i], plot[j] = plot[j], plot[i]
            out.append(f"{plot[i]} {plot[j]}")
        else:
            out.append(plot.count(0))
            plot = [-1 if x == 0 else x for x in plot]
    for line in out:
        print(line)
    print(*plot)


main()
