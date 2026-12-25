import sys


def win_chance(balls, runs, a, b):
    players = [[v / 100 for v in a], [v / 100 for v in b]]
    later = [[1.0, 1.0]] + [[0.0, 0.0] for _ in range(runs)]
    for ball in range(balls - 1, -1, -1):
        now = [[1.0, 1.0]] + [[0.0, 0.0] for _ in range(runs)]
        over = 1 if ball % 6 == 5 else 0
        for need in range(1, runs + 1):
            for who in range(2):
                p = players[who]
                stay = who ^ over
                one = need - 1
                two = need - 2 if need > 2 else 0
                four = need - 4 if need > 4 else 0
                now[need][who] = p[0] * later[need][stay] + p[1] * later[one][1 if over else who ^ 1] + p[2] * later[two][stay] + p[3] * later[four][stay]  # viz: ball
        later = now
    return later[runs][0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print("%.9f" % win_chance(data[0], data[1], data[2:7], data[7:12]))


main()
