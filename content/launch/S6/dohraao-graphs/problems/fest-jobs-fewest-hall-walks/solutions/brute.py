import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    hall = data[2:2 + n]
    need = [0] * n
    for i in range(m):
        a, b = data[2 + n + 2 * i], data[3 + n + 2 * i]
        need[b - 1] |= 1 << (a - 1)
    memo = {}

    def best(done, at):
        if done == (1 << n) - 1:
            return 0
        if (done, at) not in memo:
            out = 10**9
            for j in range(n):
                if not done >> j & 1 and need[j] & done == need[j]:
                    out = min(out, best(done | 1 << j, hall[j]) + (hall[j] != at))
            memo[(done, at)] = out
        return memo[(done, at)]

    answer = min(best(0, 1), best(0, 2))
    print(answer if answer < 10**9 else -1)


main()
