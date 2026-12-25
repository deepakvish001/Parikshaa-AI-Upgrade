import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, x, board = data[0], data[1], data[2:]
    board.append(x)
    chain = []
    slot = n + 1
    while slot >= 1:
        chain.append(slot)
        slot //= 2
    chain.reverse()
    items = [(board[s - 1], 1 if s == n + 1 else 0, s) for s in chain]
    items.sort()
    answer = 0
    for target, (value, is_new, _) in zip(chain, items):
        board[target - 1] = value
        if is_new:
            answer = target
    print(answer)
    print(*board)


main()
