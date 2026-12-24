import sys


def best_joy(n, b, v, cost, joy):
    fits = [i for i in range(len(cost)) if cost[i] <= v]
    if fits:
        k = max(fits, key=lambda i: cost[i])
        row = [0] * (b + 1)
        for i, (c, j) in enumerate(zip(cost, joy)):
            for money in range(b, c - 1, -1):
                if i != k:
                    row[money] = max(row[money], row[money - c] + j)
        return row[b] + joy[k]
    plain = [0] * (b + 1)
    used = [0] * (b + 1)
    for c, j in zip(cost, joy):
        for money in range(b, -1, -1):
            top = used[money]
            if c <= v and plain[money] + j > top:
                top = plain[money] + j
            if c <= money:
                if used[money - c] + j > top:
                    top = used[money - c] + j
                if plain[money - c] + j > plain[money]:
                    plain[money] = plain[money - c] + j
            used[money] = top
        best = max(plain[b], used[b])  # viz: activity
    return max(plain[b], used[b])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, b, v = data[0], data[1], data[2]
    print(best_joy(n, b, v, data[3::2], data[4::2]))


main()
