import sys


def habit(scores, cards, eps):
    top = max(scores[c] for c in cards)
    best = [c for c in cards if top - scores[c] <= 1e-9]
    chance = [0.0] * len(scores)
    for c in cards:
        chance[c] += eps / len(cards)
    for c in best:
        chance[c] += (1 - eps) / len(best)
    return chance


def main():
    lines = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(lines))):
        R, C, n = (int(x) for x in next(lines).split())
        alpha, gamma, eps = (float(x) for x in next(lines).split())
        cards = []
        for _ in range(R):
            cards.append([c for c, x in enumerate(next(lines).split()) if x == "1"])
        score = [[0.0] * C for _ in range(R)]
        for _ in range(n):
            s, c, r, z = (int(x) for x in next(lines).split())
            target = float(r)
            if z >= 0:
                for d, p in enumerate(habit(score[z], cards[z], eps)):
                    target += gamma * p * score[z][d]
            score[s][c] = (1 - alpha) * score[s][c] + alpha * target
        for row in score:
            print(" ".join("%.6f" % x for x in row))
        for s in range(R):
            print(" ".join("%.6f" % x for x in habit(score[s], cards[s], eps)))


main()
