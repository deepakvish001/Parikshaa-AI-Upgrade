import sys


class Runner:
    def __init__(self, name, points, time):
        self.name = name
        self.points = points
        self.time = time


# Wrong: compares only the points. Among runners with equal points it keeps the first one,
# even when a later runner finished faster.
def winner_index(runners):
    best = 0
    for i in range(1, len(runners)):
        if runners[i].points > runners[best].points:
            best = i
    return best


data = sys.stdin.read().split()
n = int(data[0])
runners = [Runner(data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])) for k in range(n)]
print(runners[winner_index(runners)].name)
