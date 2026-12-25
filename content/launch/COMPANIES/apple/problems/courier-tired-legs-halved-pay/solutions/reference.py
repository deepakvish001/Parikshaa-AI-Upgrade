import sys


def best_earning(v):
    # v: the pays in the order the orders arrive. Return the largest total.
    top = 30
    dp = [0] + [-1] * top
    for pay in v:
        new = [-1] * (top + 1)
        for t in range(top + 1):
            have = dp[t]
            if have < 0:
                continue
            down = t - 1 if t else 0
            if have > new[down]:
                new[down] = have
            if t < top:
                got = have + (pay >> t)
                if got > new[t + 1]:
                    new[t + 1] = got
        dp = new  # viz: order
    return max(dp)


def main():
    data = sys.stdin.read().split()
    print(best_earning([int(x) for x in data[1:]]))


main()
