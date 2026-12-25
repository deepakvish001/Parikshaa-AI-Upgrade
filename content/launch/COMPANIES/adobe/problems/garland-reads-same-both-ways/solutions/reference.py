import sys


def fewest_pulls(s):
    # Return the fewest beads to pull out, or -1.
    n = len(s)
    g = [[0] * n for _ in range(n)]  # most beads kept with l and r as outer kept beads, 0 = impossible
    for l in range(n - 1, -1, -1):
        g[l][l] = 1  # viz: one
        for r in range(l + 1, n):
            if s[l] != s[r]:
                continue
            best = 2 if r - l <= 2 else 0
            for i in (l + 1, l + 2):
                for j in (r - 1, r - 2):
                    if i <= j and g[i][j] and g[i][j] + 2 > best:
                        best = g[i][j] + 2
            g[l][r] = best  # viz: pair
    kept = 0
    for l in (0, 1):
        for r in (n - 1, n - 2):
            if 0 <= l <= r < n:
                kept = max(kept, g[l][r])
    return n - kept if kept else -1


def main():
    s = sys.stdin.readline().strip()
    print(fewest_pulls(s))


main()
