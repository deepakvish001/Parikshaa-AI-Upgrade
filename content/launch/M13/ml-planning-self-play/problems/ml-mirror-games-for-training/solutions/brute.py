import sys
import math


def turned(table):
    n = len(table)
    return [[table[n - 1 - c][r] for c in range(n)] for r in range(n)]


def lowest_loss(boards, mover, visits, winner):
    rows = []
    for board, who, tried, won in zip(boards, mover, visits, winner):
        n = len(board)
        z = 0 if won == 0 else (1 if won == who else -1)
        total = sum(tried)
        stones = [[(0 if x == 0 else 1 if x == who else -1) for x in line] for line in board]
        share = [[tried[r * n + c] / total for c in range(n)] for r in range(n)]
        for _ in range(2):
            for _ in range(4):
                policy = [x for line in share for x in line] + [tried[-1] / total]
                rows.append((str(stones), z, policy))
                stones, share = turned(stones), turned(share)
            stones = [line[::-1] for line in stones]
            share = [line[::-1] for line in share]
    value_part = policy_part = 0.0
    for key, z, policy in rows:
        same = [row for row in rows if row[0] == key]
        v = sum(row[1] for row in same) / len(same)
        value_part += (z - v) ** 2
        for a, x in enumerate(policy):
            if x > 0:
                policy_part -= x * math.log(sum(row[2][a] for row in same) / len(same))
    return len(set(row[0] for row in rows)), value_part / len(rows), policy_part / len(rows)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        M, n = data[at], data[at + 1]
        at += 2
        boards, mover, visits, winner = [], [], [], []
        for _ in range(M):
            mover.append(data[at])
            winner.append(data[at + 1])
            at += 2
            boards.append([data[at + r * n:at + r * n + n] for r in range(n)])
            at += n * n
            visits.append(data[at:at + n * n + 1])
            at += n * n + 1
        print("%d %.6f %.6f" % lowest_loss(boards, mover, visits, winner))


main()
