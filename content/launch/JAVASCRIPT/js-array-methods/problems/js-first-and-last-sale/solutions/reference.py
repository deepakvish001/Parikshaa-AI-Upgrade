import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    records = [(data[2 + 2 * i], int(data[3 + 2 * i])) for i in range(n)]
    for name in data[2 + 2 * n:2 + 2 * n + q]:
        places = [i + 1 for i, (item, qty) in enumerate(records) if item == name and qty > 0]
        if places:
            print(places[0], records[places[0] - 1][1], places[-1])
        else:
            print("never")


main()
