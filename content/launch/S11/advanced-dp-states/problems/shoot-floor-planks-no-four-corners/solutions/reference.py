import sys


def count_floors(h, w, floor):
    # floor[r] is row r, '.' or '#'. Return the number of valid plank layouts, mod 1000000007.
    mod = 1000000007
    free = [sum(1 << r for r in range(h) if floor[r][c] == ".") for c in range(w)] + [0]
    ways = {(0, 0): 1}
    for c in range(w):
        here, after = free[c], free[c + 1]
        square = here & (here >> 1) & after & (after >> 1)
        found = {}

        def fill(r, taken, out, upright, list_):
            if r == h:
                list_.append((out, upright))
                return
            bit = 1 << r
            if not here & bit or taken & bit:
                fill(r + 1, taken, out, upright, list_)
                return
            if after & bit:
                fill(r + 1, taken, out | bit, upright, list_)
            if r + 1 < h and here & (bit << 1) and not taken & (bit << 1):
                fill(r + 2, taken, out, upright | bit, list_)

        nxt = {}
        for (taken, need), v in ways.items():
            options = found.get(taken)
            if options is None:
                options = found[taken] = []
                fill(0, taken, 0, 0, options)
            for out, upright in options:
                if need & ~upright:
                    continue
                open_ = square & ~upright & ~out & ~(out >> 1)
                key = (out, open_)
                nxt[key] = (nxt.get(key, 0) + v) % mod
        ways = nxt  # viz: column
    return ways.get((0, 0), 0)


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    print(count_floors(h, w, data[2:]))


main()
