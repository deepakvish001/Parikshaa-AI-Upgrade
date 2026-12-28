import sys
import math


def log_weight(x, a, b):
    return a * math.log(x) - b * x


def log_jump(start, end, s):
    # log(end) is normal around log(start) with deviation s
    far = (math.log(end) - math.log(start)) / s
    return -0.5 * far * far - math.log(end * s * math.sqrt(2 * math.pi))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        here, s, a, b = (float(v) for v in data[at + 1:at + 5])
        at += 5
        z = [float(v) for v in data[at:at + n]]
        at += n
        u = [float(v) for v in data[at:at + n]]
        at += n
        places = []
        for i in range(n):
            if s > 0:
                there = here * math.exp(s * z[i])
                forth = log_weight(here, a, b) + log_jump(here, there, s)
                back = log_weight(there, a, b) + log_jump(there, here, s)
                if math.log(u[i]) < min(0.0, back - forth):
                    here = there
            places.append(here)
        print("%d %.8f %.8f %.8f" % (n, sum(places) / n, max(places), places[-1]))


main()
