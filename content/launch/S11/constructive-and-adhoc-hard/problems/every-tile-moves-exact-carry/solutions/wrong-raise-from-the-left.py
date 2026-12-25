import sys


def carry_tiles(s, S):
    # s[i] is '+' or '-'. Return p (1-based new places) with exactly S steps, or [] if none.
    n = len(s)
    if s[0] != "+" or s[-1] != "-" or S % 2:
        return []
    half = S // 2
    low = [1 if s[t] == "+" or (t + 1 < n and s[t + 1] == "-") else 0 for t in range(n)]
    high = [0] * n
    plus, minus = 0, s.count("-")
    for t in range(n):
        if s[t] == "+":
            plus += 1
        else:
            minus -= 1
        high[t] = min(plus, minus)
    if not sum(low) <= half <= sum(high):
        return []
    above = [0] * (n + 1)
    for h in high:
        if h:
            above[h - 1] += 1
    for v in range(n - 1, -1, -1):
        above[v] += above[v + 1]
    total, level = sum(low), 0
    size = sum(1 for t in range(n) if high[t] and not low[t])
    while total + size <= half and (level == 0 or size):
        total += size
        level += 1
        size = above[level]
    f = [max(low[t], min(high[t], level)) for t in range(n)]
    free = [high[t] > level and f[t] == level for t in range(n)]
    wait = [0] * n
    for t in range(n):
        if free[t]:
            wait[t] = (s[t] == "-" and t > 0 and free[t - 1]) + (t + 1 < n and s[t + 1] == "+" and free[t + 1])
    ready = [t for t in range(n) if free[t] and wait[t] == 0]
    extra = half - total
    for t in [t for t in range(n) if free[t]][:extra]:
        f[t] += 1
    extra = 0
    while extra:
        t = ready.pop()
        f[t] += 1
        extra -= 1
        for u, holds in ((t + 1, t + 1 < n and s[t + 1] == "-"), (t - 1, t > 0 and s[t] == "+")):
            if holds and free[u]:
                wait[u] -= 1
                if wait[u] == 0:
                    ready.append(u)
    p = [0] * n
    open_tiles, open_places = [], []
    before = 0
    for t in range(n):
        step = f[t] - before  # viz: place
        if s[t] == "+":
            if step == 0:
                p[open_tiles.pop()] = t + 1
            else:
                open_places.append(t + 1)
            open_tiles.append(t)
        else:
            p[t] = open_places.pop()
            if step < 0:
                p[open_tiles.pop()] = t + 1
            else:
                open_places.append(t + 1)
        before = f[t]
    return p


def main():
    data = sys.stdin.read().split()
    for q in range(int(data[0])):
        try:
            p = carry_tiles(data[1 + 2 * q], int(data[2 + 2 * q]))
        except IndexError:
            p = []
        print(" ".join(map(str, p)) if p else "-1")


main()
