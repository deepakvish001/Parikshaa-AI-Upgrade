import sys


def main():
    data = sys.stdin.read().split()
    n, B = int(data[0]), int(data[1])
    price = [int(x) for x in data[2:]]
    count = 0
    for mask in range(1, 1 << n):
        chosen = [price[i] for i in range(n) if mask >> i & 1]
        if sum(chosen) - max(chosen) <= B:
            count += 1
    print(count)


main()
