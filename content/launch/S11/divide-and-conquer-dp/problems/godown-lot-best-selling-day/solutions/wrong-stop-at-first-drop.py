import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = [int(x) for x in data[1:n + 1]]
    fee = [int(x) for x in data[n + 1:]]
    rent = [0] * n
    for d in range(1, n):
        rent[d] = rent[d - 1] + fee[d - 1]
    out = []
    at = 0
    for i in range(n):
        at = max(at, i)
        while at + 1 < n and price[at + 1] - rent[at + 1 - i] > price[at] - rent[at - i]:
            at += 1
        out.append(at + 1)
    print(*out)


main()
