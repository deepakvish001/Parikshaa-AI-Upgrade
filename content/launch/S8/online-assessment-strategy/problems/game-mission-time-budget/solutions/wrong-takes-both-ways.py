import sys


def best_score(T, a, p, b, q):
    # Return the largest total points within T minutes.
    best = [0] * (T + 1)
    for i in range(len(a)):
        old = best[:]
        for cost, gain in ((a[i], p[i]), (b[i], q[i])):
            if cost <= T:
                taken = [v + gain for v in best[:T + 1 - cost]]
                best[cost:] = map(max, best[cost:], taken)
        score = best[T]  # viz: mission
    return score


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_score(data[1], data[2::4], data[3::4], data[4::4], data[5::4]))


main()
