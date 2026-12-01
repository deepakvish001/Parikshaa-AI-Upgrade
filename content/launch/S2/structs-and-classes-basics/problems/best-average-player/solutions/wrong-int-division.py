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


# Wrong: compares the averages with integer division. 161 // 2 = 80 and 240 // 3 = 80 look equal,
# so the first player stays, although 80.5 is bigger than 80.
def best_player(players):
    best = 0
    best_avg = total_of(players[0]) // len(players[0].scores)
    for i in range(1, len(players)):
        avg = total_of(players[i]) // len(players[i].scores)
        if avg > best_avg:
            best = i
            best_avg = avg
    return best


def avg_hundredths(p):
    k = len(p.scores)
    return (200 * total_of(p) + k) // (2 * k)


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
