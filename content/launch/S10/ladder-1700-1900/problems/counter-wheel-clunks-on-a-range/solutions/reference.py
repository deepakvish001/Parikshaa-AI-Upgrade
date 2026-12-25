import sys


def upto(limit, k, c):
    if limit < 0:
        return 0
    ways = {(0, 0, 0): 1}
    for pos in range(len(str(max(limit, k)))):
        top = limit // 10**pos % 10
        add = k // 10**pos % 10
        moves = [{}, {}]
        for carry in (0, 1):
            for d in range(10):
                key = (int(d + add + carry >= 10), (d > top) - (d < top))
                moves[carry][key] = moves[carry].get(key, 0) + 1
        new = {}
        for (carry, used, big), w in ways.items():
            for (out, side), many in moves[carry].items():
                key = (out, used + out, big if side == 0 else int(side > 0))
                new[key] = new.get(key, 0) + w * many
        ways = new  # viz: wheel
    return sum(w for (carry, used, big), w in ways.items() if used == c and not big)


def count_readings(low, high, k, c):
    return upto(high, k, c) - upto(low - 1, k, c)


def main():
    for _ in range(int(sys.stdin.readline())):
        low, high, k, c = map(int, sys.stdin.readline().split())
        print(count_readings(low, high, k, c))


main()
