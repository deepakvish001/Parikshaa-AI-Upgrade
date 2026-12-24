import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    balls, runs = data[0], data[1]
    players = [data[2:7], data[7:12]]

    def go(ball, need, who):
        if need <= 0:
            return 1.0
        if ball == balls:
            return 0.0
        total = 0.0
        for index, score in enumerate([0, 1, 2, 4]):
            p = players[who][index] / 100
            if p == 0:
                continue
            swaps = (score == 1) + (ball % 6 == 5)
            total += p * go(ball + 1, need - score, (who + swaps) % 2)
        return total

    print("%.9f" % go(0, runs, 0))


main()
