import sys


class Runner:
    def __init__(self, name, points, time):
        self.name = name
        self.points = points
        self.time = time


def beats(a, b):
    # Return True when runner a is strictly better than runner b:
    # more points, or equal points and a smaller time.
    # TODO: your code here
    return False


def winner_index(runners):
    # Return the index of the winner. On a full tie, the first runner wins.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    runners = []
    for k in range(n):
        runners.append(Runner(data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])))
    w = winner_index(runners)
    sys.stdout.write(runners[w].name + "\n")


main()
