import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = [int(x) for x in data[1:n + 1]]
    fee = [int(x) for x in data[n + 1:]]
    out = []
    for i in range(n):
        rent = 0
        top = None
        day = i
        for j in range(i, n):
            if j > i:
                rent += fee[j - i - 1]
            if top is None or price[j] - rent > top:
                top = price[j] - rent
                day = j
        out.append(day + 1)
    print(*out)


main()
