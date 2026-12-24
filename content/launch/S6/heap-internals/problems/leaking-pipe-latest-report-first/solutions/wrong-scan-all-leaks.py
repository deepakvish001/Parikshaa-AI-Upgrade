import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    open_leaks, out = {}, []
    for i in range(data[0]):
        p, s = data[1 + 2 * i], data[2 + 2 * i]
        if p:
            open_leaks[p] = s
            continue
        best = 0
        for pipe, severity in open_leaks.items():
            if best == 0 or severity > open_leaks[best] or (severity == open_leaks[best] and pipe < best):
                best = pipe
        if best:
            del open_leaks[best]
        out.append(best)
    print(*out)


main()
