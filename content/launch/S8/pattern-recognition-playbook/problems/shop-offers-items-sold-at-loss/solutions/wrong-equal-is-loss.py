import sys


def loss_items(margin, offers):
    # offers holds (l, r, d). Return (number of loss items, first loss item or 0).
    n = len(margin)
    change = [0] * (n + 2)
    for l, r, d in offers:
        change[l] += d
        change[r + 1] -= d
    cut = lost = first = 0
    for item in range(1, n + 1):
        cut += change[item]  # viz: walk
        if cut >= margin[item - 1]:
            lost += 1  # viz: loss
            if first == 0:
                first = item
    return lost, first


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    margin = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:]]
    offers = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    print(*loss_items(margin, offers))


main()
