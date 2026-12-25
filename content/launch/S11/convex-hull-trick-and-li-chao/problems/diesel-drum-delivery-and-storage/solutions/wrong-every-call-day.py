import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need, price, fee, keep = ([int(v) for v in data[1 + k::4]] for k in range(4))
    lines = []
    dp = kept = weighted = before = 0
    for i in range(n):
        m = price[i] - kept
        lines.append((m, dp + fee[i] - m * before - weighted))
        weighted += need[i] * kept
        before += need[i]
        best = None
        for slope, base in lines:
            value = slope * before + base
            if best is None or value < best:
                best = value
        dp = min(dp, best + weighted) if need[i] == 0 else best + weighted
        kept += keep[i]
    print(dp)


main()
