import sys


def leader_of(a):
    # Index of the biggest value. We move only on a strictly bigger value,
    # so on a tie the smaller index stays the leader.
    best = 0
    for j in range(1, len(a)):
        if a[j] > a[best]:
            best = j
    return best


def add_booth(totals, won, row):
    # Add one booth: its votes go into the totals, and its leader wins one more booth.
    for j in range(len(row)):
        totals[j] += row[j]
    leader = leader_of(row)
    won[leader] += 1  # viz: booth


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
    winner = leader_of(totals)  # viz: winner
    sys.stdout.write(str(winner + 1) + "\n" + " ".join(map(str, won)) + "\n")


main()
