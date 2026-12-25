import sys


def fewest_changes(n, heat, rules):
    # heat[1..n] is 1 or 2; rules is a list of pairs (a, b). Return the changes, or -1.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    order = [j for j in range(1, n + 1) if waiting[j] == 0]
    low = [0 if heat[j] == 1 else 1 for j in range(n + 1)]
    high = [0 if heat[j] == 2 else 1 for j in range(n + 1)]
    for job in order:
        for nxt in after[job]:
            step = 0 if heat[job] == heat[nxt] else 1
            low[nxt] = max(low[nxt], low[job] + step)  # viz: push
            high[nxt] = max(high[nxt], high[job] + step)
            waiting[nxt] -= 1
            if waiting[nxt] == 0:
                order.append(nxt)
    if len(order) < n:
        return -1
    return sum(1 for k in range(1, n) if heat[order[k]] != heat[order[k - 1]])


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    heat = [0] + [int(x) for x in data[2:2 + n]]
    rules = [(int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])) for k in range(m)]
    print(fewest_changes(n, heat, rules))


main()
