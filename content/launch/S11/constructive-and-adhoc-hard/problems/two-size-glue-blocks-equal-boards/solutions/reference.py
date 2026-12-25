import sys


def equal_boards(a):
    # Return (jobs, list of (i, j, k)) with boards numbered from 1, or None if they can never be equal.
    n, total = len(a), sum(a)
    if n == 1:
        return 0, []
    if n % 3 == 0 and total % 3:
        return None
    low, high, short = max(a), max(a) + 4 * 10**9, min(a)
    while low < high:
        T = (low + high) // 2
        D = n * T - total
        if 2 * D >= 3 * (T - short) and sum(max(0, 3 * (T - v) - D) for v in a) <= D:
            high = T
        else:
            low = T + 1
    T = low
    while True:
        D = n * T - total
        m = D // 3
        d = [T - v for v in a]
        if D % 3 == 0 and (T - short + 1) // 2 <= m and sum(v % 2 for v in d) <= m and sum(max(0, v - m) for v in d) <= m:
            break
        T += 1
    big = [max(0, v - m) for v in d]
    rest = m - sum(big)
    for i in range(n):
        more = min(rest, d[i] // 2 - big[i])
        big[i] += more  # viz: share
        rest -= more
    small = [d[i] - 2 * big[i] for i in range(n)]
    pairs = []
    i, j = 0, n - 1
    done = 0
    while done < m:
        if small[i] == 0:
            i += 1
        elif big[j] == 0:
            j -= 1
        else:
            k = min(small[i], big[j])
            pairs.append((i, j, k))  # viz: match
            small[i] -= k
            big[j] -= k
            done += k
    bad, need = -1, 0
    for u, v, c in pairs:
        if u == v:
            bad, need = u, c
    plan = []
    for u, v, c in pairs:
        if u == v:
            continue
        if need and u != bad and v != bad:
            k = min(c, need)
            plan.append((bad + 1, v + 1, k))
            plan.append((u + 1, bad + 1, k))
            c -= k
            need -= k
        if c:
            plan.append((u + 1, v + 1, c))
    return m, plan


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        a = data[at + 1:at + 1 + n]
        at += 1 + n
        answer = equal_boards(a)
        if answer is None:
            print(-1)
            continue
        m, plan = answer
        print(m, len(plan))
        for line in plan:
            print(*line)


main()
