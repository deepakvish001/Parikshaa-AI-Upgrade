import sys


def best_delete(s, k):
    # Return (smallest remainder, position from 1).
    n = len(s)
    suf = [0] * (n + 1)
    power = [1 % k] * (n + 1)
    for i in range(n - 1, -1, -1):
        length = n - 1 - i
        suf[i] = (int(s[i]) * power[length] + suf[i + 1]) % k
        power[length + 1] = power[length] * 10 % k
    best, where = k, 0
    pre = 0
    for i in range(n):
        value = (pre * power[n - 1 - i] + suf[i + 1]) % k  # viz: erase
        if value < best:
            best, where = value, i + 1
        pre = (pre * 10 + int(s[i])) % k
    return best, where


def main():
    s, k = sys.stdin.read().split()
    print(*best_delete(s, int(k)))


main()
