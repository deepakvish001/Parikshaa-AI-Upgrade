import sys
import math


def variance_on(day, betas):
    keep, noise = 1.0, 0.0
    for b in betas[:day - 1]:
        noise += keep * b
        keep *= 1 - b
    b = betas[day - 1]
    return keep, noise, b, 1 / ((1 - b) / b + 1 / noise)


def one_photo(today, start, day, betas):
    if day == 1:
        if len(betas) == 1:
            return list(start), 0.0, math.log(betas[0])
        return list(start), 0.0, math.log(variance_on(2, betas)[3])
    keep, noise, b, var = variance_on(day, betas)
    mean = []
    for now, first in zip(today, start):
        mean.append(var * (math.sqrt(1 - b) / b * now + math.sqrt(keep) / noise * first))
    return mean, var, math.log(var)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D, T = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        betas = [float(v) for v in data[at:at + T]]
        at += T
        for _ in range(N):
            day = int(data[at])
            today = [float(v) for v in data[at + 1:at + 1 + D]]
            start = [float(v) for v in data[at + 1 + D:at + 1 + 2 * D]]
            at += 1 + 2 * D
            mean, var, log_var = one_photo(today, start, day, betas)
            print(" ".join("%.6f" % v for v in mean))
            print("%.9e %.6f" % (var, log_var))


main()
