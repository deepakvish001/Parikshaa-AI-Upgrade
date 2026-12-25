import sys
import numpy as np


def open_window(reel, l, r):
    window = reel[l - 1:r]
    return window.copy(), window.copy()


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, l, r, d = map(int, data[pos:pos + 4])
        reel = np.array(data[pos + 4:pos + 4 + n], dtype=np.int64)
        pos += 4 + n
        window, backup = open_window(reel, l, r)
        window += d
        out.append(" ".join(map(str, reel.tolist())))
        out.append(" ".join(map(str, backup.tolist())))
    print("\n".join(out))


main()
