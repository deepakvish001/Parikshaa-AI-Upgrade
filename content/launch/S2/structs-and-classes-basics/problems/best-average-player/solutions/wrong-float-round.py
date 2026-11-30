import sys


class Player:
    def __init__(self, name, scores):
        self.name = name
        self.scores = scores


def total_of(p):
    total = 0
    for s in p.scores:
        total += s
    return total


def best_player(players):
    best = 0
    best_total = total_of(players[0])
    for i in range(1, len(players)):
        cur = total_of(players[i])
        if cur * len(players[best].scores) > best_total * len(players[i].scores):
            best = i
            best_total = cur
    return best


# Wrong: rounds with floats. round() sends an exact half to the even neighbour (12.5 -> 12),
# and 29 / 200 * 100 is 14.499999999999998 in a double, so 0.145 becomes 0.14 instead of 0.15.
def avg_hundredths(p):
    avg = total_of(p) / len(p.scores)
    return round(avg * 100)


data = sys.stdin.read().split()
n = int(data[0])
players = []
pos = 1
for _ in range(n):
    k = int(data[pos + 1])
    players.append(Player(data[pos], [int(x) for x in data[pos + 2: pos + 2 + k]]))
    pos += 2 + k
b = best_player(players)
h = avg_hundredths(players[b])
print(players[b].name + " " + str(h // 100) + "." + str(h % 100).zfill(2))
