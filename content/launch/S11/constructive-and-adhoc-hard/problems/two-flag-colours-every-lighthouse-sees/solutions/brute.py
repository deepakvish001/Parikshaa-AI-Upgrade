import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    at = [0] * (n + 1)
    for i in range(m):
        at[data[2 + 2 * i]] |= 1 << i
        at[data[3 + 2 * i]] |= 1 << i
    groups = [g for g in at if g & (g - 1)]
    best, pick = n + 1, 0
    for mask in range(1 << m):
        bad = 0
        for g in groups:
            if mask & g == 0 or mask & g == g:
                bad += 1
        if bad < best:
            best, pick = bad, mask
    print("".join("R" if pick >> i & 1 else "W" for i in range(m)))


main()
