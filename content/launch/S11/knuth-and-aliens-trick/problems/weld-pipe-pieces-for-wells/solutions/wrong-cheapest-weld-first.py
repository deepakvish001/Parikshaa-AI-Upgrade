import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    parts = [int(v) for v in data[2:]]
    total = 0
    while len(parts) > m:
        price, at = min((parts[t] + parts[t + 1], t) for t in range(len(parts) - 1))
        total += price
        parts[at : at + 2] = [price]
    print(total)


main()
