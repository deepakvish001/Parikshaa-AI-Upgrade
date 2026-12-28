import sys


def play(job, plates):
    n, v, d, plate, group, warm, half, patience, epochs, rate, clip, gain, w, rows, check = job
    w, best_w, best = w[:], w[:], None
    steps = ended = bad = seen = 0
    while ended < epochs and bad < patience:
        pending = []
        starts = list(range(0, n, plate))
        for number, first in enumerate(starts, 1):
            if seen == plates:
                return steps, ended, best, best_w, w
            seen += 1
            pending += rows[first:first + plate]
            if number % group and number < len(starts):
                continue
            slope = [0.0] * d
            for row in pending:
                miss = sum(a * b for a, b in zip(w, row)) - row[d]
                slope = [s + 2 * miss * x / len(pending) for s, x in zip(slope, row)]
            length = sum(s * s for s in slope) ** 0.5
            if length > clip:
                slope = [s * clip / length for s in slope]
            steps += 1
            now = rate * steps / warm if steps <= warm else rate / 2.0 ** ((steps - warm) // half)
            w = [a - now * s for a, s in zip(w, slope)]
            pending = []
        ended += 1
        loss = sum((sum(a * b for a, b in zip(w, row)) - row[d]) ** 2 for row in check) / v
        if best is None or loss < best - gain:
            best, best_w, bad = loss, w[:], 0
        else:
            bad += 1
    return steps, ended, best, best_w, w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        head = [int(x) for x in data[at:at + 10]]
        n, v, d, k = head[0], head[1], head[2], head[9]
        at += 10
        rate, clip, gain = [float(x) for x in data[at:at + 3]]
        at += 3
        w = [float(x) for x in data[at:at + d]]
        at += d
        turns = [int(x) for x in data[at:at + k]]
        at += k
        table = [[float(x) for x in data[at + i * (d + 1):at + (i + 1) * (d + 1)]] for i in range(n + v)]
        at += (n + v) * (d + 1)
        job = head[:9] + [rate, clip, gain, w, table[:n], table[n:]]
        for plates in (sum(turns), 10 ** 9):
            steps, ended, best, best_w, last = play(job, plates)
            print("%d %d %.6f" % (steps, ended, -1 if best is None else best))
            print(" ".join("%.6f" % x for x in best_w))
            print(" ".join("%.6f" % x for x in last))


main()
