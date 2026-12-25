import sys


def best_give_up(limit, need):
    n = len(need)
    order = sorted(range(n), key=need.__getitem__)
    cnt = [0] * (n + 1)
    tot = [0] * (n + 1)
    top = 1
    while top * 2 <= n:
        top *= 2
    best = (0, 0, 0)
    at = 0
    while at < n:
        c = need[order[at]]
        while at < n and need[order[at]] == c:
            i = order[at] + 1
            while i <= n:
                cnt[i] += 1
                tot[i] += c
                i += i & -i
            at += 1
        pos = caught = used = 0
        step = top
        while step:
            q = pos + step
            if q <= n and used + tot[q] + c * (q - caught - cnt[q]) <= limit:
                pos = q
                caught += cnt[q]
                used += tot[q]
            step //= 2
        if caught and caught >= best[0]:
            i = before = spent = 0
            step = top
            while step:
                q = i + step
                if q <= n and before + cnt[q] < caught:
                    i = q
                    before += cnt[q]
                    spent += tot[q]
                step //= 2
            last = spent + need[i] + c * (i - before)
            if caught > best[0] or last < best[1]:
                best = (caught, last, c)
        here = (c, caught, best[0])  # viz: cap
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[:2]
    print(*best_give_up(limit, data[2:]))


main()
