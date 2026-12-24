import sys


def days_covered(used, checks):
    # checks is a list of (l, x). Return the list of answers.
    n = len(used)
    total = [0] * (n + 1)
    for i, u in enumerate(used):
        total[i + 1] = total[i] + u
    answer = []
    for l, x in checks:
        limit = total[l - 1] + x
        lo, hi = l - 1, n
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if total[mid] <= limit:
                lo = mid  # viz: keep
            else:
                hi = mid - 1  # viz: cut
        answer.append(lo - (l - 1))
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    used = data[2:n + 2]
    checks = [(data[n + 2 + 2 * k], data[n + 3 + 2 * k]) for k in range(q)]
    print(*days_covered(used, checks), sep="\n")


main()
