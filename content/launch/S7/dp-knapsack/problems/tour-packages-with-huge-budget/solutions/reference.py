import sys


def most_stars(n, B, price, stars):
    top = sum(stars)
    INF = 10**18
    low = [0] + [INF] * top
    for i in range(n):
        p, s = price[i], stars[i]
        for total in range(top, s - 1, -1):
            if low[total - s] + p < low[total]:
                low[total] = low[total - s] + p
        cheapest = low[s]  # viz: item
    return max(t for t in range(top + 1) if low[t] <= B)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(most_stars(data[0], data[1], data[2::2], data[3::2]))


main()
