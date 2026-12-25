import sys


def hire_spells(n, k, lo, hi, a):
    # a is indexed from 0. Return (total, spells) with days from 1; (-1, []) if k spells do not fit.
    if k * lo > n:
        return -1, []
    big = 1 << 17
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + a[i]

    def plan(fee, tie):
        cost = fee * big + tie
        best = [0] * (n + 1)
        came = [-1] * (n + 1)
        base = [0] * (n + 1)
        window = [0] * (n + 1)
        head = tail = 0
        for i in range(1, n + 1):
            j = i - lo
            if j >= 0:
                value = base[j]
                while tail > head and base[window[tail - 1]] <= value:
                    tail -= 1
                window[tail] = j
                tail += 1
            score = best[i - 1]
            if tail > head:
                if window[head] < i - hi:
                    head += 1
            if tail > head:
                take = base[window[head]] + prefix[i] * big - cost
                if take > score:
                    score = take
                    came[i] = window[head]
            best[i] = score
            base[i] = score - prefix[i] * big
        spells = []
        i = n
        while i > 0:
            if came[i] < 0:
                i -= 1
            else:
                spells.append((came[i], i))
                i = came[i]
        spells.reverse()
        return spells

    low, high = -100000000, 100000000
    while low < high:
        mid = (low + high) // 2
        runs = len(plan(mid, 1))  # viz: fee
        if runs <= k:
            high = mid
        else:
            low = mid + 1
    few = plan(low, 1)
    many = plan(low, -1)
    extra = k - len(few)
    chosen = None
    if extra == 0:
        chosen = few
    elif len(many) == k:
        chosen = many
    elif len(few) > 0:
        chosen = many[:extra] + few
    else:
        for i, (s, e) in enumerate(few):
            t = i + extra
            if t < len(many) and s <= many[t][0] and many[t][1] <= e:
                chosen = many[:t] + [(many[t][0], e)] + few[i + 1 :]
                break
    if chosen is None:
        free = [True] * (n + 1)
        done_few = [0] * (n + 1)
        done_many = [0] * (n + 1)
        for spells, done in ((few, done_few), (many, done_many)):
            for s, e in spells:
                done[e] += 1
                for day in range(s + 1, e):
                    free[day] = False
        x = y = 0
        for v in range(n + 1):
            x += done_few[v]
            y += done_many[v]
            if free[v] and y - x == extra:
                chosen = many[:y] + few[x:]
                break
    total = sum(prefix[e] - prefix[s] for s, e in chosen)
    return total, [(s + 1, e) for s, e in chosen]


def main():
    data = sys.stdin.read().split()
    n, k, lo, hi = (int(v) for v in data[:4])
    a = [int(v) for v in data[4 : 4 + n]]
    total, spells = hire_spells(n, k, lo, hi, a)
    print(total)
    for first, last in spells:
        print(first, last)


main()
