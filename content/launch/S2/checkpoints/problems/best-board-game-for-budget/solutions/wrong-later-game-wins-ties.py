import sys


class Game:
    def __init__(self, price, stars):
        self.price = price
        self.stars = stars


def best_game(n, budget, games):
    best = -1
    for i in range(n):
        g = games[i]
        if g.price > budget:  # viz: look
            continue
        if best == -1 or g.stars > games[best - 1].stars or (g.stars == games[best - 1].stars and g.price <= games[best - 1].price):
            best = i + 1
    return best


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, budget = data[0], data[1]
    games = [Game(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    print(best_game(n, budget, games))


main()
