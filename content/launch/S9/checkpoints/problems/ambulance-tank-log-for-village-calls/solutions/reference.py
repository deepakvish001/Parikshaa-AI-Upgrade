import sys


def tank_log(f, d):
    # d[i] is the distance of call i. Return (fills, passed, left).
    left = f
    fills = 0
    passed = 0
    for i in range(len(d)):
        need = 2 * d[i]
        if need > f:
            passed += 1  # viz: skip
        else:
            if need > left:
                left = f
                fills += 1
            left -= need  # viz: go
    return fills, passed, left


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, f = data[0], data[1]
    print(*tank_log(f, data[2:2 + n]))


main()
