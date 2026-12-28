import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        runs, steps = int(data[at]), int(data[at + 1])
        lo, hi, lr, b1, b2, eps = [float(x) for x in data[at + 2:at + 8]]
        at += 8
        for _ in range(runs):
            loud, quiet = float(data[at]), float(data[at + 1])
            period, phase, start = int(data[at + 2]), int(data[at + 3]), float(data[at + 4])
            at += 5
            m = v = total = lost_plain = lost_careful = 0.0
            plain = careful = start
            used = None
            for t in range(1, steps + 1):
                g = loud if t % period == phase else -quiet
                total += g
                lost_plain += g * plain
                lost_careful += g * careful
                m = b1 * m + (1 - b1) * g
                v = b2 * v + (1 - b2) * g * g
                rate = lr / (v ** 0.5 + eps)
                if used is None or rate < used:
                    used = rate
                plain = min(hi, max(lo, plain - rate * m))
                careful = min(hi, max(lo, careful - used * m))
            best = min(total * lo, total * hi)
            print("%.6f %.6f %.6f %.6f" % (plain, careful, lost_plain - best, lost_careful - best))


main()
