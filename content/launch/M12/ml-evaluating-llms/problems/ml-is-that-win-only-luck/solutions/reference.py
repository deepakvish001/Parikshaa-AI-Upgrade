import sys
import numpy as np


def luck_or_win(wins, ties, losses, z, width):
    n = wins + ties + losses
    p = np.where(n > 0, (wins + 0.5 * ties) / np.maximum(n, 1), 0.5)
    noise = p * (1 - p)
    zz = z * z
    centre = (n * p + zz / 2) / (n + zz)
    half = z * np.sqrt(n * noise + zz / 4) / (n + zz)
    low, high = centre - half, centre + half
    verdict = (low > 0.5).astype(int) - (high < 0.5).astype(int)
    ww = width * width
    b = 2 * noise - ww
    need = zz * (b + np.sqrt(b * b + ww * (1 - ww))) / ww
    extra = np.maximum(np.ceil(need).astype(np.int64) - n, 0)
    return low, high, verdict, extra


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, z, width = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        wins, ties, losses = np.array(data[at:at + 3 * k], dtype=np.int64).reshape(3, k)
        at += 3 * k
        low, high, verdict, extra = luck_or_win(wins, ties, losses, z, width)
        for i in range(k):
            out.append("%.6f %.6f %d %d" % (low[i], high[i], verdict[i], extra[i]))
    print("\n".join(out))


main()
