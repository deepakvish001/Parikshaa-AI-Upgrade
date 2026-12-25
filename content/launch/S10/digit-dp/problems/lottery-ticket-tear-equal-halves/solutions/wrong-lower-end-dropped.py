import sys


def tearable(lo, hi):
    # Return how many tickets in [lo, hi] are tearable.
    exact = [[0] * 163 for _ in range(19)]
    exact[0][0] = 1
    for r in range(1, 19):
        for t in range(9 * r + 1):
            exact[r][t] = sum(exact[r - 1][max(0, t - 9):t + 1])

    halves = []
    for h in range(1, 82):
        need = [[0] * (h + 1)]
        for r in range(1, 19):
            last = need[-1]
            row = [0] * (h + 1)
            tail = exact[r - 1][h]
            for a in range(1, h + 1):
                row[a] = sum(last[max(1, a - 9):a + 1]) + (tail if a <= 9 else 0)
            need.append(row)
        halves.append(need)

    def below(n):
        digits = str(n)
        total = 0
        for h in range(1, 82):
            need = halves[h - 1]
            used, cut = 0, False
            found = 0
            for i, ch in enumerate(digits):
                r = len(digits) - 1 - i
                for d in range(int(ch)):
                    s = used + d
                    if cut or s == h:
                        if s <= 2 * h:
                            found += exact[r][2 * h - s]
                    elif s < h:
                        found += need[r][h - s]
                used += int(ch)
                cut = cut or used == h
                if used > 2 * h or (used > h and not cut):
                    break
            if found:
                total += found  # viz: half
        return total

    return below(hi + 1) - below(lo + 1)


def main():
    lo, hi = map(int, sys.stdin.read().split())
    print(tearable(lo, hi))


main()
