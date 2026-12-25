import sys


def main():
    data = sys.stdin.read().split()
    n, k, c = int(data[0]), int(data[1]), int(data[2])
    brand = [int(x) for x in data[3:3 + 2 * n:2]]
    price = [int(x) for x in data[4:4 + 2 * n:2]]
    done = []
    savings = []
    for b in brand:
        if b in done:
            continue
        done.append(b)
        prices = []
        for i in range(n):
            if brand[i] == b:
                prices.append(price[i])
        prices.sort(reverse=True)
        savings.extend(prices[k - 1::k])
    savings.sort(reverse=True)
    print(sum(price) - sum(savings[:c]))


main()
