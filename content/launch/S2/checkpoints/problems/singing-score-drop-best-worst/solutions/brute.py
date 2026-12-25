import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    left = data[1:]
    order = []
    while left:
        low = min(left)
        left.remove(low)
        order.append(low)
    print(sum(order[1:-1]))


main()
