import sys


def main():
    P = 998244353
    data = [int(x) for x in sys.stdin.read().split()]
    players = []
    at = 1
    for _ in range(data[0]):
        d = data[at]
        players.append(data[at + 1:at + d + 2])
        at += d + 2
    size = sum(len(w) - 1 for w in players) + max(len(w) - 1 for w in players) + 1
    answer = [0] * size
    for captain in range(len(players)):
        ways = {0: 1}
        for i, w in enumerate(players):
            step = 2 if i == captain else 1
            after = {}
            for total, have in ways.items():
                for r, v in enumerate(w):
                    after[total + step * r] = (after.get(total + step * r, 0) + have * v) % P
            ways = after
        for total, have in ways.items():
            answer[total] = (answer[total] + have) % P
    print(*answer)


main()
