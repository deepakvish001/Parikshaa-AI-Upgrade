import sys


def race_loss(rewards, logp, lengths, gamma):
    total, moves, first = 0.0, 0, []
    for r, l, size in zip(rewards, logp, lengths):
        for t in range(size):
            credit = sum(gamma ** (u - t) * r[u] for u in range(t, size))
            if t == 0:
                first.append(credit)
            total -= credit * l[t]
            moves += 1
    return total / moves, first


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, T, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        lengths = [int(x) for x in data[at:at + b]]
        at += b
        cells = [float(x) for x in data[at:at + 2 * b * T]]
        at += 2 * b * T
        rows = [cells[i * T:i * T + T] for i in range(2 * b)]
        loss, first = race_loss(rows[:b], rows[b:], lengths, gamma)
        print("%.8f" % loss)
        print(" ".join("%.8f" % x for x in first))


main()
