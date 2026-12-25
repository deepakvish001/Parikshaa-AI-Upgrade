import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, t = data[:3]
    ways = [[] for _ in range(n + 1)]
    for i in range(m):
        ways[data[3 + 2 * i]].append(data[4 + 2 * i])
    wins = [[square == n] * (t + 1) for square in range(n + 1)]

    def good_bid(square, chips, bid):
        if not any(wins[to][chips - bid] for to in ways[square]):
            return False
        for reply in range(bid + 1, t - chips + 1):
            if not all(wins[to][chips + reply] for to in ways[square]):
                return False
        return True

    changed = True
    while changed:
        changed = False
        for square in range(1, n):
            for chips in range(t + 1):
                if ways[square] and not wins[square][chips]:
                    if any(good_bid(square, chips, bid) for bid in range(chips + 1)):
                        wins[square][chips] = changed = True
    answer = []
    for square in range(1, n + 1):
        answer.append(wins[square].index(True) if True in wins[square] else -1)
    print(*answer)


main()
