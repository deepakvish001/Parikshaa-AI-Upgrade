import sys


def board_losses(prices, sold, k):
    names = sorted(set(prices))
    low, rest = names[0], names[1:]
    best = [None] * (len(names) + 1)
    for mask in range(1 << len(rest)):
        board = [low] + [p for b, p in enumerate(rest) if mask >> b & 1]
        loss = 0
        for p, w in zip(prices, sold):
            pay = max(b for b in board if b <= p)
            loss += w * (p - pay) ** 2
        size = len(board)
        if best[size] is None or loss < best[size]:
            best[size] = loss
    out = []
    for j in range(1, k + 1):
        out.append(min(best[1:min(j, len(names)) + 1]))
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        prices = data[at:at + n]
        sold = data[at + n:at + 2 * n]
        at += 2 * n
        print(*board_losses(prices, sold, k))


main()
