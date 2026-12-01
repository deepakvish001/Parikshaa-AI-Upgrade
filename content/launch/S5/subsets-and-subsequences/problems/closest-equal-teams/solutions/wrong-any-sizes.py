import sys

sys.setrecursionlimit(10000)


# Wrong: plain pick/not-pick with no size count, so teams of 1 and n - 1 players (even an
# empty team B) are allowed. The smallest difference and its count come from illegal splits.
def split_teams(r):
    n = len(r)
    best = [None, 0]

    def go(i, sum_a, sum_b):
        if i == n:
            diff = abs(sum_a - sum_b)
            if best[0] is None or diff < best[0]:
                best[0], best[1] = diff, 1
            elif diff == best[0]:
                best[1] += 1
            return
        go(i + 1, sum_a + r[i], sum_b)
        go(i + 1, sum_a, sum_b + r[i])

    go(1, r[0], 0)
    return best


data = sys.stdin.buffer.read().split()
n = int(data[0])
d, w = split_teams([int(x) for x in data[1:1 + n]])
print(d, w)
