import sys
import numpy as np


def lucky_draw(minutes, new_map, shuffles):
    n = len(minutes)
    k = int(new_map.sum())
    total = int(minutes.sum())
    real = n * int(new_map @ minutes) - k * total
    far = (n * (shuffles @ minutes) - k * total) * (1 if real >= 0 else -1)
    hits = int(np.count_nonzero(far >= abs(real)))
    return real / (k * (n - k)), (1 + hits) / (1 + len(shuffles))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        minutes = np.array(data[at + 2:at + 2 + n], dtype=np.int64)
        at += 2 + n
        digits = np.frombuffer("".join(data[at:at + 1 + b]).encode(), dtype=np.uint8)
        draws = (digits - 48).astype(np.int64).reshape(1 + b, n)
        at += 1 + b
        gap, p = lucky_draw(minutes, draws[0], draws[1:])
        print("%.9f %.9f" % (gap, p))


main()
