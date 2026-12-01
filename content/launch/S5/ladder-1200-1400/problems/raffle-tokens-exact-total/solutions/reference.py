import sys


def first_ways(n, k, s, m):
    # Backtracking in increasing order, so the ways come out in dictionary order. A branch is kept
    # only if it can still be finished: r numbers taken from v, v + 1, ..., n can make exactly every
    # total between the r smallest (v + ... + v + r - 1) and the r largest (n - r + 1 + ... + n).
    ways = []
    path = []

    def pick(start, r, rem):
        if r == 0:
            ways.append(path[:])  # viz: found
            return
        for v in range(start, n - r + 2):
            low = r * v + r * (r - 1) // 2       # v and the next r - 1 numbers
            if low > rem:
                break                            # bigger v only makes it worse
            high = v + (r - 1) * n - (r - 1) * (r - 2) // 2  # v and the r - 1 largest
            if high < rem:
                continue                         # v is too small to reach rem
            path.append(v)  # viz: choose
            pick(v + 1, r - 1, rem - v)
            path.pop()
            if len(ways) == m:
                return

    pick(1, k, s)
    return ways


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n, k, s, m = (int(x) for x in data[1 + 4 * q:5 + 4 * q])
        ways = first_ways(n, k, s, m)
        out.append(str(len(ways)))
        for w in ways:
            out.append(" ".join(map(str, w)))
    print("\n".join(out))


main()
