import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need, price, fee, keep = ([int(v) for v in data[1 + k::4]] for k in range(4))
    lines = []
    dp = kept = weighted = before = first = 0
    for i in range(n):
        m = price[i] - kept
        lines.append((m, dp + fee[i] - m * before - weighted))
        weighted += need[i] * kept
        before += need[i]
        best = None
        for j in range(first, min(i + 1, first + 60)):
            value = lines[j][0] * before + lines[j][1]
            if best is None or value < best:
                best, at = value, j
        last = lines[i][0] * before + lines[i][1]
        if last < best:
            best, at = last, i
        first = at
        dp = min(dp, best + weighted) if need[i] == 0 else best + weighted
        kept += keep[i]
    print(dp)


main()
