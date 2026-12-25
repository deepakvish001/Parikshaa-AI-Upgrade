import sys


def expected_bonus(n, k, a):
    M = 998244353
    hundred = pow(100, M - 2, M)
    free = [x * hundred % M for x in a]
    inverse = [0] + [pow(x * hundred % M, M - 2, M) for x in range(1, 101)]
    f = [0] * (n + 1)
    g = [0] * (n + 1)
    before = [0] * (n + 1)
    window, zeros, answer = 1, 0, 0
    for i in range(1, n + 1):
        if a[i - 1]:
            window = window * free[i - 1] % M
        else:
            zeros += 1
        if i > k:
            if a[i - k - 1]:
                window = window * inverse[a[i - k - 1]] % M
            else:
                zeros -= 1
        if i >= k and not zeros:
            j = i - k
            taken = (1 - free[j - 1]) % M if j else 1
            f[i] = window * (f[j] + taken) % M  # viz: ends
            g[i] = window * (g[j] + f[j] + (taken * before[j - 1] if j else 0)) % M
        before[i] = (before[i - 1] + f[i]) % M
        answer = (answer + f[i]) % M
    return answer * answer % M


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(expected_bonus(data[0], data[1], data[2:]))


main()
