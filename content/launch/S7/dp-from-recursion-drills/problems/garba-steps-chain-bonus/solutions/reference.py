import sys


def best_score(a, b, k):
    m = len(b)
    best = [0] * (m + 1)
    end = [0] * (m + 1)
    for ch in a:
        next_best = [0] * (m + 1)
        next_end = [0] * (m + 1)
        for j in range(1, m + 1):
            top = best[j] if best[j] > next_best[j - 1] else next_best[j - 1]
            if ch == b[j - 1]:
                here = best[j - 1] + 1
                if end[j - 1] and end[j - 1] + 1 + k > here:
                    here = end[j - 1] + 1 + k
                next_end[j] = here
                if here > top:
                    top = here
            next_best[j] = top
        best, end = next_best, next_end  # viz: row
    return best[m]


def main():
    a, b, k = sys.stdin.read().split()
    print(best_score(a, b, int(k)))


main()
