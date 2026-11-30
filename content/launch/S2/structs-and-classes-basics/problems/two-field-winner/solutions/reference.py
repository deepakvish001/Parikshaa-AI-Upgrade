import sys


class Runner:
    def __init__(self, name, points, time):
        self.name = name
        self.points = points
        self.time = time


def beats(a, b):
    # True when runner a is strictly better than runner b.
    if a.points != b.points:
        return a.points > b.points
    return a.time < b.time


def winner_index(runners):
    # Keep the index of the best runner. A full tie never moves best, so the first one stays.
    best = 0
    for i in range(1, len(runners)):
        pts = runners[i].points
        sec = runners[i].time
        if beats(runners[i], runners[best]):  # viz: check
            best = i  # viz: move
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    runners = []
    for k in range(n):
        runners.append(Runner(data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])))
    w = winner_index(runners)
    name = runners[w].name
    sys.stdout.write(name + "\n")  # viz: print


main()
