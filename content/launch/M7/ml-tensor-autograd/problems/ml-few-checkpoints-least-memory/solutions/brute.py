import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        sizes = data[at + 1:at + 1 + n]
        at += n + 1
        best = None
        for mask in range(2 ** (n - 1)):
            kept, load, peak, stretch = [0], sizes[0], sizes[0], 0
            for i in range(1, n):
                if mask >> (i - 1) & 1:
                    kept.append(i)
                    load += sizes[i]
                    stretch = 0
                else:
                    stretch += sizes[i]
                peak = max(peak, load + stretch)
            if best is None or peak < best[0]:
                best = (peak, kept[-1] + 1 - len(kept), kept)
        print(best[0], best[1])
        print(" ".join(map(str, best[2])))


main()
