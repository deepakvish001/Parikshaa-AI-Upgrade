import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count):
        nonlocal at
        at += count
        return [float(v) for v in data[at - count:at]]

    for _ in range(int(data[0])):
        d, c, rounds, skip = (int(v) for v in take(4))
        mu = take(d)
        link = [take(d) for _ in range(d)]
        starts = [take(d) for _ in range(c)]
        draws = [[take(d) for _ in range(c)] for _ in range(rounds)]
        notes = []
        for r in range(c):
            x = starts[r][:]
            for i in range(rounds):
                for j in range(d):
                    # the exponent is -square / 2 * x_j^2 + linear * x_j + something without x_j
                    square = link[j][j]
                    linear = square * mu[j]
                    for o in range(d):
                        if o != j:
                            linear -= link[j][o] * (x[o] - mu[o])
                    x[j] = linear / square + draws[i][r][j] / math.sqrt(square)
                if i >= skip:
                    notes.append(x[:])
        size = len(notes)
        mean = [math.fsum(v[j] for v in notes) / size for j in range(d)]
        print(" ".join("%.8f" % v for v in mean))
        for a in range(d):
            print(" ".join("%.8f" % (math.fsum((v[a] - mean[a]) * (v[b] - mean[b]) for v in notes) / size) for b in range(d)))


main()
