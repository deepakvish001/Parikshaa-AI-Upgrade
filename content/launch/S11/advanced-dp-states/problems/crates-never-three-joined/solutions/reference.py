import sys


MOD = 1000000007


def place_crates(grid):
    w = len(grid[0])
    dp = {0: (0, 1)}
    for row in grid:
        for c in range(w):
            shift = 2 * c
            new = {}
            for state, (best, ways) in dp.items():
                above = state >> shift & 3
                left = state >> shift - 2 & 3 if c else 0
                cleared = state & ~(3 << shift)
                choices = [(cleared, best)]
                if row[c] == "." and above != 2 and left != 2 and not (above and left):
                    if left:
                        choices.append((cleared & ~(3 << shift - 2) | 10 << shift - 2, best + 1))
                    else:
                        choices.append((cleared | (2 if above else 1) << shift, best + 1))
                for key, total in choices:
                    old = new.get(key)
                    if old is None or old[0] < total:
                        new[key] = (total, ways)
                    elif old[0] == total:
                        new[key] = (total, (old[1] + ways) % MOD)
            dp = new  # viz: cell
    top = max(best for best, _ in dp.values())
    return top, sum(ways for best, ways in dp.values() if best == top) % MOD


def main():
    data = sys.stdin.read().split()
    print(*place_crates(data[2:]))


main()
