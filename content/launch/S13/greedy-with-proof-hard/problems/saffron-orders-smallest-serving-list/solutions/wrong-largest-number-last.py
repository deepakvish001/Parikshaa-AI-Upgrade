import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    p, d = data[1::2], data[2::2]
    waiting = list(range(n))
    end, out = sum(p), []
    while waiting:
        fit = [i for i in waiting if d[i] >= end]
        if not fit:
            print(-1)
            return
        i = max(fit)
        waiting.remove(i)
        end -= p[i]
        out.append(i + 1)
    print(*reversed(out))


main()
