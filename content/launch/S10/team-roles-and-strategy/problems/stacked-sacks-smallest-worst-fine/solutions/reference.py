import sys


def least_worst_fine(d, c, w, rules):
    # d[i], c[i], w[i] belong to lot i; rules holds (u, v) with u before v. Return the smallest worst fine.
    n = len(d)
    ordered = sorted(rules, reverse=True)
    low = 0
    high = max(w) * sum(d)
    while low < high:
        mid = (low + high) // 2
        due = [0] * n
        for i in range(n):
            due[i] = c[i] + mid // w[i]
        for u, v in ordered:
            if due[v] - d[v] < due[u]:
                due[u] = due[v] - d[v]
        clock = 0
        fits = True
        for i in sorted(range(n), key=due.__getitem__):
            clock += d[i]
            if clock > due[i]:
                fits = False
                break
        if fits:  # viz: probe
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    w = data[2 + 2 * n:2 + 3 * n]
    at = 2 + 3 * n
    rules = []
    for k in range(m):
        rules.append((data[at + 2 * k] - 1, data[at + 2 * k + 1] - 1))
    print(least_worst_fine(d, c, w, rules))


main()
