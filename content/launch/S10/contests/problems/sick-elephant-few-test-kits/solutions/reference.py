import sys


def fewest_tests(n, trays, kits):
    # trays holds bit masks of elephants. Return the fewest tests in the worst case, or -1.
    never = 99
    full = (1 << n) - 1
    useful = list(set(t & full for t in trays))
    groups = [s for s in range(1, full + 1) if s & (s - 1)]
    prev = [0] * (full + 1)
    for s in groups:
        prev[s] = never
    for _ in range(kits):
        cur = [0] * (full + 1)
        for s in groups:
            best = never
            for t in useful:
                a = s & t
                if a and a != s:
                    x = prev[a]
                    if x < best - 1:
                        y = cur[s ^ a]
                        if y > x:
                            x = y
                        if x < best - 1:
                            best = x + 1
            cur[s] = best  # viz: group
        prev = cur
    return -1 if prev[full] >= never else prev[full]


def main():
    data = sys.stdin.read().split()
    n, m, kits = int(data[0]), int(data[1]), int(data[2])
    trays = [int(row[::-1], 2) for row in data[3:3 + m]]
    print(fewest_tests(n, trays, kits))


main()
