import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:]]
    houses = list(zip(a[0::2], a[1::2]))
    lox = min(a[0::2])
    hix = max(a[0::2])
    loy = min(a[1::2])
    hiy = max(a[1::2])
    pad = (hix - lox + hiy - loy) // 2 + 2
    best = None
    ways = 0
    for p in range(lox - pad, hix + pad + 1):
        for q in range(loy - pad, hiy + pad + 1):
            worst = 0
            for x, y in houses:
                d = abs(p - x) + abs(q - y)
                if d > worst:
                    worst = d
                    if best is not None and worst > best:
                        break
            if best is None or worst < best:
                best = worst
                ways = 1
            elif worst == best:
                ways += 1
    print(best, ways)


main()
