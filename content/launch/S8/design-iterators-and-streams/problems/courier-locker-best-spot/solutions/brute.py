import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    seen = []
    for x in data[1:1 + q]:
        seen.append(int(x))
        order = sorted(seen)
        spot = order[(len(order) - 1) // 2]
        total = 0
        for v in order:
            total += abs(v - spot)
        print(spot, total)


main()
