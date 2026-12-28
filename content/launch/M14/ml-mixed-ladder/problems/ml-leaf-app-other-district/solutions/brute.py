import sys


def corrected(row, old, now):
    fits = [p / o * r for p, o, r in zip(row, old, now)]
    whole = sum(fits)
    return [f / whole for f in fits]


def move_app(chance, old, cost, rounds):
    now = list(old)
    for _ in range(rounds):
        add = [0.0] * len(old)
        for row in chance:
            for j, p in enumerate(corrected(row, old, now)):
                add[j] += p
        now = [v / len(chance) for v in add]
    sprays, total = [], 0.0
    for row in chance:
        p = corrected(row, old, now)
        loss = [sum(c * x for c, x in zip(line, p)) for line in cost]
        s = 0
        while loss[s] - min(loss) >= 1e-9:
            s += 1
        sprays.append(s)
        total += loss[s]
    return now, sprays, total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, q, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = []
        for _ in range(1 + q + n):
            rows.append([float(x) for x in data[at:at + k]])
            at += k
        now, sprays, total = move_app(rows[1 + q:], rows[0], rows[1:1 + q], rounds)
        print(" ".join("%.6f" % x for x in now))
        print(" ".join(str(s) for s in sprays))
        print("%.6f" % total)


main()
