import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        cnt = [0] * 30   # cnt[b] = how many days of the window a[l..r] have bit b
        cur = 0          # the OR of the window a[l..r]
        l = 0
        best = -1        # the shortest length found so far; -1 = none yet
        for r in range(n):
            x = a[r]
            while x:   # add day r: count each of its bits
                low = x & -x
                cnt[low.bit_length() - 1] += 1
                x ^= low
            cur |= a[r]
            while l < r:
                lost = 0   # the bits only day l has: they leave with it
                x = a[l]
                while x:
                    low = x & -x
                    if cnt[low.bit_length() - 1] == 1:
                        lost |= low
                    x ^= low
                if cur ^ lost < k:
                    break   # without day l the OR drops below k: keep day l
                x = a[l]
                while x:   # remove day l
                    low = x & -x
                    cnt[low.bit_length() - 1] -= 1
                    x ^= low
                cur ^= lost
                l += 1   # viz: drop
            if cur >= k:   # a[l..r] is the shortest stretch ending at day r with OR >= k
                length = r - l + 1
                best = length if best == -1 else min(best, length)   # viz: fit
        out.append(best)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
