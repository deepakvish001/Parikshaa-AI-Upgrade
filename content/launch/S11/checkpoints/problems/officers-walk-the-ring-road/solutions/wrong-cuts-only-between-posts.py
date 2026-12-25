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
        run = 0
        for i in range(n):
            run += have[i]
            if low <= upto[i] - run <= high:
                return True
        return False

    left, right = 0, n - 1
    while left < right:
        mid = (left + right) // 2
        if fits(mid):  # viz: test
            right = mid
        else:
            left = mid + 1
    return left


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    have = [int(x) for x in data[1:n + 1]]
    need = [int(x) for x in data[n + 1:]]
    print(last_arrival(n, have, need))


main()
