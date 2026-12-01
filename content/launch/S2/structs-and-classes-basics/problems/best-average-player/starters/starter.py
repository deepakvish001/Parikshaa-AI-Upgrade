import sys


class Player:
    def __init__(self, name, scores):
        self.name = name
        self.scores = scores


def total_of(p):
    # Return the sum of p.scores.
    # TODO: your code here
    return 0


def best_player(players):
    # Return the index of the player with the best average.
    # Two averages that are equal as fractions are a tie: return the first such player.
    # TODO: your code here
    return 0


def avg_hundredths(p):
    # Return the average of p.scores times 100, rounded half up to a whole number.
    # Example: scores 1 0 0 0 0 0 0 0 have average 0.125, so return 13.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    players = []
    pos = 1
    for _ in range(n):
        name = data[pos]
        k = int(data[pos + 1])
        players.append(Player(name, [int(x) for x in data[pos + 2: pos + 2 + k]]))
        pos += 2 + k
    b = best_player(players)
    h = avg_hundredths(players[b])
    sys.stdout.write(players[b].name + " " + str(h // 100) + "." + str(h % 100).zfill(2) + "\n")


main()
