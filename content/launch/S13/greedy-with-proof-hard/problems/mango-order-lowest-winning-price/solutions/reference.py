import sys


def lowest_prices(n, due, price):
    # due[i] and price[i] belong to order i (0-based). Return the n answers.
    day = [min(x, n) for x in due]
    free = list(range(n + 1))  # free[t] leads to the last free day <= t, 0 for none
    chosen = [False] * n
    for i in sorted(range(n), key=lambda i: -price[i]):
        x = day[i]
        while free[x] != x:
            free[x] = free[free[x]]
            x = free[x]
        if x:
            chosen[i] = True
            free[x] = x - 1
    count = [0] * (n + 2)
    least = [10**9] * (n + 2)  # cheapest chosen order due by day t
    for i in range(n):
        if chosen[i]:
            count[day[i]] += 1
            least[day[i]] = min(least[day[i]], price[i])
    for t in range(1, n + 1):
        count[t] += count[t - 1]
        least[t] = min(least[t], least[t - 1])
    full = [n + 1] * (n + 2)  # first full day >= t
    for t in range(n, 0, -1):
        full[t] = t if count[t] == t else full[t + 1]
    dearest = [0] * (n + 2)  # dearest refused order whose full day is >= t
    for i in range(n):
        if not chosen[i]:
            f = full[day[i]]
            dearest[f] = max(dearest[f], price[i])
    for t in range(n, 0, -1):
        dearest[t] = max(dearest[t], dearest[t + 1])
    result = []
    for i in range(n):
        result.append(dearest[day[i]] if chosen[i] else least[full[day[i]]])  # viz: ask
    return result


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(*lowest_prices(n, data[1::2], data[2::2]))


main()
