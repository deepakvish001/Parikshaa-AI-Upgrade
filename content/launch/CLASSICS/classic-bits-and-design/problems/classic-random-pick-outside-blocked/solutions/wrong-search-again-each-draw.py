import sys


def pick_free(n, blocked, rs):
    # blocked has the resting numbers; rs has the random numbers, each below n - len(blocked).
    k = n - len(blocked)
    resting = set(blocked)
    stand_in = {}
    up = k
    for low in sorted(b for b in blocked if b < k):
        while up in resting:
            up += 1
        stand_in[low] = up  # viz: pair
        up += 1
    out = []
    for r in rs:
        x = r
        if r in resting:
            rank = 0
            for b in blocked:
                if b < r:
                    rank += 1
            up = k - 1
            for _ in range(rank + 1):
                up += 1
                while up in resting:
                    up += 1
            x = up
        drawn = x
        out.append(drawn)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    print(*pick_free(n, data[3:3 + m], data[3 + m:]))


main()
