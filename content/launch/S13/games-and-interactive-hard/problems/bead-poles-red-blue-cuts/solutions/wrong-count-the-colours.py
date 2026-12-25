import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    lead = [0] * (n + 1)
    often = {}
    for i in range(1, n + 1):
        lead[i] = lead[int(data[i])] + (1 if data[n + 1][i - 1] == "R" else -1)
        often[lead[i]] = often.get(lead[i], 0) + 1
    rani = equal = below = 0
    # pairs with lead x + y > 0: count y > -x
    keys = sorted(often)
    total = 0
    upto = {}
    for k in range(-n - 1, n + 2):
        total += often.get(k, 0)
        upto[k] = total
    for x in keys:
        rani += often[x] * (n - upto[-x])
        equal += often[x] * often.get(-x, 0)
    rani = (rani - sum(often[x] for x in keys if x > 0)) // 2
    equal = (equal - often.get(0, 0)) // 2
    print(rani, equal, n * (n - 1) // 2 - rani - equal)


main()
