import sys


def last_minute(a, b):
    # Return the smallest finishing minute modulo 1000000007.
    order = list(range(len(a)))
    moved = True
    while moved:
        moved = False
        for k in range(len(order) - 1):
            x, y = order[k], order[k + 1]
            if a[y] * b[x] < a[x] * b[y]:
                order[k], order[k + 1] = y, x
                moved = True
    now = 0
    for i in order:
        now = (now * (b[i] + 1) + a[i]) % 1000000007  # viz: dress
    return now


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(last_minute(data[1::2], data[2::2]))


main()
