import sys


def leader_of(a):
    # Return the index of the biggest value in a. On a tie, the smaller index wins.
    # TODO: your code here
    return 0


def add_booth(totals, won, row):
    # Add one booth: add row[j] to totals[j] for every candidate j,
    # and give one more booth to the leader of row (use leader_of).
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    b, m = int(data[0]), int(data[1])
    totals = [0] * m
    won = [0] * m
    pos = 2
    for _ in range(b):
        row = [int(x) for x in data[pos:pos + m]]
        pos += m
        add_booth(totals, won, row)
    winner = leader_of(totals)
    sys.stdout.write(str(winner + 1) + "\n" + " ".join(map(str, won)) + "\n")


main()
