import sys
import numpy as np


def error_rates(p_values, real, alpha):
    says_yes = p_values <= alpha
    nothing = says_yes[real == 0]
    works = says_yes[real == 1]
    one = nothing.sum() / max(1, says_yes.sum()) if nothing.size else -1.0
    if works.size == 0:
        return one, -1.0, -1.0
    power = works.mean()
    return one, 1 - power, power


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, alpha = int(data[at]), float(data[at + 1])
        at += 2
        p_values = np.array(data[at:at + n], dtype=np.float64)
        at += n
        real = np.array(data[at:at + n], dtype=np.int64)
        at += n
        one, two, power = error_rates(p_values, real, alpha)
        print("%.6f %.6f %.6f" % (one, two, power))


main()
