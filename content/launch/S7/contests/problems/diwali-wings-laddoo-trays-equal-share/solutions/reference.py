import sys


def fewest_laddoos(a, b, k):
    best = [None] * k
    best[0] = 0
    for small, big in zip(a, b):
        new = [None] * k
        for tray in (small, big):
            shift = tray % k  # viz: tray
            for r in range(k):
                if best[r] is None:
                    continue
                total = best[r] + tray
                s = r + shift if r + shift < k else r + shift - k
                if new[s] is None or total < new[s]:
                    new[s] = total
        best = new
    return -1 if best[0] is None else best[0]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + 2 * n:2]]
    b = [int(x) for x in data[3:2 + 2 * n:2]]
    print(fewest_laddoos(a, b, k))


main()
