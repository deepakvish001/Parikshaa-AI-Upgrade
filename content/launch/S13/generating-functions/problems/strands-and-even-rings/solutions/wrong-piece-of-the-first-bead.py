import sys


def main():
    n, s, r = map(int, sys.stdin.read().split())
    p = 998244353
    ways = [1]
    for m in range(1, n + 1):
        total = 0
        pick = 1  # (m-1)(m-2)...: the other beads of the piece, in order
        for k in range(1, m + 1):
            # a strand of k beads is an order of the beads, the piece is C(m-1, k-1) sets
            # pick = (m-1)! / (m-k)!, so the number of strands is pick * k / 2
            forms = 2 * s if k == 1 else k * s
            if k >= 4 and k % 2 == 0:
                forms += r
            total += pick * forms * ways[m - k]
            pick = pick * (m - k) % (2 * p)
        ways.append(total // 2 % p)
    print(ways[n])


main()
