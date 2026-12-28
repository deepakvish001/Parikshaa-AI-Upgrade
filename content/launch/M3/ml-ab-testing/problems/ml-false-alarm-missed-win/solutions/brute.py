import sys


def error_rates(p_values, real, alpha):
    false_alarm = quiet = found = missed = 0
    for p, r in zip(p_values, real):
        if r == 0:
            if p <= alpha:
                false_alarm += 1
            else:
                quiet += 1
        elif p <= alpha:
            found += 1
        else:
            missed += 1
    one = false_alarm / (false_alarm + quiet) if false_alarm + quiet else -1
    if found + missed == 0:
        return one, -1, -1
    return one, missed / (found + missed), found / (found + missed)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, alpha = int(data[at]), float(data[at + 1])
        at += 2
        p_values = [float(x) for x in data[at:at + n]]
        at += n
        real = [int(x) for x in data[at:at + n]]
        at += n
        print("%.9f %.9f %.9f" % error_rates(p_values, real, alpha))


main()
