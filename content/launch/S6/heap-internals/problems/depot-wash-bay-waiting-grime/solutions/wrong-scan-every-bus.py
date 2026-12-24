import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    waiting, buses, out = [], 0, []
    for i in range(data[0]):
        t, g = data[1 + 2 * i], data[2 + 2 * i]
        if g:
            buses += 1
            waiting.append((buses, t, g))
        elif not waiting:
            out.append(0)
        else:
            best = waiting[0]
            for bus in waiting:
                if bus[2] + t - bus[1] > best[2] + t - best[1]:
                    best = bus
            waiting.remove(best)
            out.append(best[0])
    print(*out)


main()
