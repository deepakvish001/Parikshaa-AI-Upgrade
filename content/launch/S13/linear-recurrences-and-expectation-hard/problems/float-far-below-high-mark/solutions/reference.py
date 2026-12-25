import sys


MOD = 998244353


def minutes_until_alarm(n, d, up, down):
    # up[i], down[i] are the weights at mark i, for i = 1..n-1. Return the answers for s = d..n-1.
    inverse = [0, 1]
    for x in range(2, 1001):
        inverse.append((MOD - MOD // x) * inverse[MOD % x] % MOD)
    fair, clock = [0, 1], [0, 0]
    step, fall = 1, 0
    for i in range(1, n):
        ratio = down[i] * inverse[up[i]] % MOD
        step = step * ratio % MOD
        fall = (ratio * (fall - 1) - 1) % MOD
        fair.append((fair[i] + step) % MOD)
        clock.append((clock[i] + fall) % MOD)  # viz: mark
    answer = [0] * (n + 1)
    for m in range(n - 1, d - 1, -1):
        low = m - d
        top = (fair[m] - fair[low]) * pow(fair[m + 1] - fair[low], MOD - 2, MOD) % MOD
        time = clock[m] - top * clock[m + 1] - (1 - top) * clock[low]
        answer[m] = (time + top * answer[m + 1]) % MOD  # viz: high
    return answer[d:n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[:2]
    print(*minutes_until_alarm(n, d, [0] + data[2::2], [0] + data[3::2]))


main()
