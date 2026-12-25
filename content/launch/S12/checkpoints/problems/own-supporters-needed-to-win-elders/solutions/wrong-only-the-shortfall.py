import sys


def fewest_own(v, queries):
    # queries is a list of (l, r, t) with l and r counted from 1. Return a list.
    groups = []
    for bits in range(1, 31):
        values = [x for x in v if x.bit_length() == bits]
        if not values:
            continue
        before = [0]
        for x in v:
            before.append(before[-1] + (x.bit_length() == bits))  # viz: group
        total = [0]
        for x in values:
            total.append(total[-1] + x)
        table = [values]
        half = 1
        while 2 * half <= len(values):
            last = table[-1]
            table.append(list(map(min, last[:-half], last[half:])))
            half *= 2
        groups.append((before, total, table))
    answers = []
    for l, r, t in queries:
        own = have = 0
        for before, total, table in groups:
            if have >= t:
                break
            lo, hi = before[l - 1], before[r]
            if lo == hi:
                continue
            level = (hi - lo).bit_length() - 1
            small = min(table[level][lo], table[level][hi - (1 << level)])
            if have < small:
                need = small if small < t else t
                own += need - have
                have = need
            if have >= t:
                break
            have += total[hi] - total[lo]  # viz: join
        if have < t:
            own += t - have
        answers.append(max(1, t - sum(v[l - 1:r])))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    v = data[2:2 + n]
    rest = data[2 + n:]
    queries = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, fewest_own(v, queries))))


main()
