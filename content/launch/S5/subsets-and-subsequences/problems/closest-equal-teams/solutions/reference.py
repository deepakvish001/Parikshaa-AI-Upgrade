import sys

sys.setrecursionlimit(10000)


def split_teams(r):
    n = len(r)
    half = n // 2
    # suffix[i] = r[i] + r[i + 1] + ... + r[n - 1]: what is left to hand out from player i on.
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + r[i]
    best = [None, 0]  # [smallest difference so far, how many splits reach it]

    def record(diff):
        if best[0] is None or diff < best[0]:
            best[0], best[1] = diff, 1
        elif diff == best[0]:
            best[1] += 1

    def go(i, size_a, sum_a, size_b, sum_b):
        # Pruning: a full team takes nobody else, so every player left goes to the other team.
        if size_a == half:
            diff = abs(sum_a - (sum_b + suffix[i]))
            record(diff)  # viz: full
            return
        if size_b == half:
            diff = abs(sum_a + suffix[i] - sum_b)
            record(diff)  # viz: full
            return
        go(i + 1, size_a + 1, sum_a + r[i], size_b, sum_b)  # player i joins team A
        go(i + 1, size_a, sum_a, size_b + 1, sum_b + r[i])  # player i joins team B

    # The first player (index 0) is always in team A, so each split is counted once, not twice.
    go(1, 1, r[0], 0, 0)
    return best[0], best[1]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    r = [int(x) for x in data[1:1 + n]]
    diff, ways = split_teams(r)
    sys.stdout.write(f"{diff} {ways}\n")


main()
