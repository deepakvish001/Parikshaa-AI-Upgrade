import sys


def best_sum(k, a):
    best = [0] + [-1] * (k - 1)
    for x in a:
        new = best[:]
        for total in best:
            if total >= 0:
                s = total + x
                if s > new[s % k]:
                    new[s % k] = s
        best = new  # viz: take
    return best[0]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_sum(data[1], data[2:]))


main()
