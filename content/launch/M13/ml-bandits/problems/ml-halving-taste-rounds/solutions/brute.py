import sys


def rounds_for(s):
    return 0 if s == 1 else 1 + rounds_for(s - s // 2)


def taste_and_serve(table, means, budget, horizon):
    k = len(means)
    rounds = rounds_for(k)
    alive = list(range(k))
    plates = [0] * k
    while len(alive) > 1:
        s = len(alive)
        for a in alive:
            plates[a] += budget // (s * rounds)
        leave = s // 2
        for _ in range(leave):
            worst = alive[0]
            low = sum(table[worst][:plates[worst]])
            for a in alive[1:]:
                mine = sum(table[a][:plates[a]])
                if mine <= low:
                    worst, low = a, mine
            alive.remove(worst)
    winner = alive[0]
    plates[winner] += horizon - sum(plates)
    regret = 0.0
    for a in range(k):
        regret += plates[a] * (max(means) - means[a])
    return winner, plates, regret


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, c, budget, horizon = (int(x) for x in data[at:at + 4])
        at += 4
        table = [[int(x) for x in data[at + i * c:at + i * c + c]] for i in range(k)]
        at += k * c
        means = [float(x) for x in data[at:at + k]]
        at += k
        winner, plates, regret = taste_and_serve(table, means, budget, horizon)
        print("%d %.6f" % (winner, regret))
        print(" ".join(str(x) for x in plates))


main()
