import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        hens = {}
        for i in range(n):
            h, d, e = data[pos], int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            hens.setdefault(h, {})[d] = e
        for h in sorted(hens):
            days = hens[h]
            run = best = 0
            before = None
            for d in sorted(days):
                if days[d] == 0:
                    run = 0
                elif before == d - 1:
                    run += 1
                else:
                    run = 1
                before = d
                best = max(best, run)
            print(h, best, run)


main()
