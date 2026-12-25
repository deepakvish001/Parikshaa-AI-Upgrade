import sys


def best_pay(n, days, due, pay):
    order = sorted(range(n), key=lambda i: due[i])
    top = max(due)
    best = [0] * (top + 1)
    for i in order:
        d, u, p = days[i], due[i], pay[i]
        if d > u:
            continue
        for t in range(top, d - 1, -1):
            if best[t - d] + p > best[t]:
                best[t] = best[t - d] + p
        now = max(best)  # viz: field
    return max(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_pay(data[0], data[1::3], data[2::3], data[3::3]))


main()
