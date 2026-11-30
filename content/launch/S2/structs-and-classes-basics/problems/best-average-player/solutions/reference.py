import sys


class Player:
    def __init__(self, name, scores):
        self.name = name
        self.scores = scores


def total_of(p):
    # The sum of one player's scores.
    total = 0
    for s in p.scores:
        total += s
    return total


def best_player(players):
    # Compare averages exactly: cur / k > best_total / bk  is the same as  cur * bk > best_total * k.
    # Strict > keeps the first player on a tie.
    best = 0
    best_total = total_of(players[0])
    for i in range(1, len(players)):
        cur = total_of(players[i])
        k = len(players[i].scores)
        bk = len(players[best].scores)
        if cur * bk > best_total * k:  # viz: check
            best = i  # viz: move
            best_total = cur
    return best


def avg_hundredths(p):
    # The average times 100, rounded half up: floor(100 * total / k + 1/2) = (200 * total + k) // (2 * k).
    k = len(p.scores)
    return (200 * total_of(p) + k) // (2 * k)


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
    line = players[b].name + " " + str(h // 100) + "." + str(h % 100).zfill(2)
    sys.stdout.write(line + "\n")  # viz: print


main()
