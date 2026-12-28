import sys


def cheapest_line(scores, fraud, miss, noise):
    best = (miss * sum(fraud), 2.0)
    for line in sorted(set(scores), reverse=True):
        cost = 0
        for s, f in zip(scores, fraud):
            if f == 1 and s < line:
                cost += miss
            elif f == 0 and s >= line:
                cost += noise
        if cost < best[0]:
            best = (cost, line)
    return best[1], best[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, miss, noise = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = [float(x) for x in data[at:at + n]]
        at += n
        fraud = [int(x) for x in data[at:at + n]]
        at += n
        line, cost = cheapest_line(scores, fraud, miss, noise)
        print("%.6f %.6f" % (line, cost))


main()
