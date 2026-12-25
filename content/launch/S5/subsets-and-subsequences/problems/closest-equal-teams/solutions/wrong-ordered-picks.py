def split_teams(r):
    n = len(r)
    half = n // 2
    total = sum(r)
    used = [True] + [False] * (n - 1)
    seen = set()

    def go(size, s, mask):
        if size == half:
            seen.add((mask, abs(2 * s - total)))
            return
        for i in range(1, n):
            if not used[i]:
                used[i] = True
                go(size + 1, s + r[i], mask | (1 << i))
                used[i] = False

    go(1, r[0], 1)
    best = min(d for _, d in seen)
    return best, sum(1 for _, d in seen if d == best)


def main():
    data = list(map(int, open(0).read().split()))
    print(*split_teams(data[1:1 + data[0]]))


main()
