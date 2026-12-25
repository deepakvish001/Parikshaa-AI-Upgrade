import sys


def last_arrival(n, have, need):
    total = sum(need)
    upto = []
    run = 0
    for value in need:
        run += value
        upto.append(run)

    def places(x):
        # wanted places at positions 0..x of the unrolled ring (negative for x < -1)
        turns, at = divmod(x, n)
        return turns * total + upto[at]

    sum_have = [0] * n
    for i in range(1, n):
        sum_have[i] = sum_have[i - 1] + have[i - 1]

    def best_shift(d):
        return min(places(i + d) - sum_have[i] - have[i] for i in range(n) if have[i])

    def fits(d):
        low, high = -(1 << 62), 1 << 62
        before = 0
        for i in range(n):
            if have[i]:
                low = max(low, places(i - d - 1) - before)
                high = min(high, places(i + d) - before - have[i])  # viz: post
                if low > high:
                    return False
            before += have[i]
        return True

    d = 0
    while d < n // 2 and not all(places(i - d - 1) - sum_have[i] <= best_shift(d) for i in range(n) if have[i]):
        d += 1
    return d


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    have = [int(x) for x in data[1:n + 1]]
    need = [int(x) for x in data[n + 1:]]
    print(last_arrival(n, have, need))


main()
