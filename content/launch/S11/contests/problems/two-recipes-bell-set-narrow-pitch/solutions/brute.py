import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pitch = [data[2 + 2 * i:4 + 2 * i] for i in range(n)]
    at = 2 + 2 * n
    rules = [data[at + 4 * r:at + 4 * r + 4] for r in range(m)]
    best = -1
    for mask in range(1 << n):
        pick = [mask >> i & 1 for i in range(n)]
        if any(pick[i - 1] == s - 1 and pick[j - 1] == t - 1 for i, s, j, t in rules):
            continue
        used = [pitch[i][pick[i]] for i in range(n)]
        spread = max(used) - min(used)
        if best < 0 or spread < best:
            best = spread
    print(best)


main()
