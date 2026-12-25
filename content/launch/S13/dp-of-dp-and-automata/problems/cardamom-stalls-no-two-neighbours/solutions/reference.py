import sys


MOD = 1000000007


def total_best(n, lo, hi):
    # lo[i] and hi[i] are the smallest and the largest quality at stall i (from 0).
    top = max(hi)
    cnt = [0] * (top + 1)
    cnt[0] = 1
    total = 0
    for i in range(n):
        low, high = lo[i], hi[i]
        diff = [0] * (top + 2)
        zero = 0
        for d in range(top + 1):
            c = cnt[d]
            if c == 0:
                continue
            if high <= d:
                zero += c * (high - low + 1)
                continue
            if low <= d:
                zero += c * (d - low + 1)
                diff[1] += c
            else:
                diff[low - d] += c
            diff[high - d + 1] -= c
        cnt[0] = zero % MOD
        run = gain = 0
        for d in range(1, top + 1):
            run += diff[d]
            cnt[d] = run % MOD
            gain += d * cnt[d]
        total = (total * (high - low + 1) + gain) % MOD  # viz: stall
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(total_best(n, data[1::2][:n], data[2::2][:n]))


main()
