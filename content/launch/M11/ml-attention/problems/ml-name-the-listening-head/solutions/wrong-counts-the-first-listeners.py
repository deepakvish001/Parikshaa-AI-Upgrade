import sys
import numpy as np


def name_heads(maps):
    h, n, _ = maps.shape
    i = np.arange(2, n)
    before = np.diagonal(maps, -1, 1, 2).mean(axis=1)
    own = np.diagonal(maps, 0, 1, 2).mean(axis=1)
    start = maps[:, :, 0].mean(axis=1)
    seen = maps[:, 2:, :]
    bits = -(seen * np.log2(np.where(seen > 0, seen, 1.0))).sum(axis=2).mean(axis=1)
    half = 0.5 - 1e-9
    wide = np.log2(n) - 1 - 1e-9
    names = np.select(
        [before >= half, own >= half, start >= half, bits >= wide],
        ["previous", "itself", "first", "spread"],
        "mixed",
    )
    return [(str(name), float(e)) for name, e in zip(names, bits)]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        h, n = int(data[at]), int(data[at + 1])
        at += 2
        maps = data[at:at + h * n * n].reshape(h, n, n) / 1000.0
        at += h * n * n
        for name, e in name_heads(maps) or []:
            print(name, "%.6f" % (e + 0.0))


main()
