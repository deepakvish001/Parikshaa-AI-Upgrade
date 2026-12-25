import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    lots = [list(zip(data[3:3 + n], data[3 + n:3 + 2 * n])), list(zip(data[3 + 2 * n:3 + 2 * n + m], data[3 + 2 * n + m:]))]
    at = [0, 0]
    side = 0 if lots[0][0][1] <= lots[1][0][1] else 1
    clock = 0
    last = side
    while at[0] < n or at[1] < m:
        other = 1 - side
        if at[side] == len(lots[side]):
            side = other
        elif at[other] < len(lots[other]):
            d, c = lots[side][at[side]]
            d2, c2 = lots[other][at[other]]
            if clock + (s if side != last else 0) + d + s + d2 > c2:
                side = other
        d, c = lots[side][at[side]]
        clock += d + (s if side != last else 0)
        if clock > c:
            print(-1)
            return
        last = side
        at[side] += 1
    print(clock)


main()
