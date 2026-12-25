import sys
from operator import mul

MOD = 1000000007


def rare_windows(n, m, k):
    def shifts_of(name):
        # the shifts at which every pattern with these equal places fits onto itself
        return tuple(p for p in range(1, m) if name[p:] == name[:m - p])

    def join(name, p):
        # make the places i and i + p equal for every i
        name = list(name)
        for i in range(m - p):
            a, b = name[i], name[i + p]
            if a != b:
                a, b = min(a, b), max(a, b)
                name = [a if x == b else x for x in name]
        return name

    start = list(range(m))
    names = {(): start}
    waiting = [()]
    while waiting:
        name = names[waiting.pop()]
        for p in range(1, m):
            if name[p:] != name[:m - p]:
                more = join(name, p)
                key = shifts_of(more)
                if key not in names:
                    names[key] = more
                    waiting.append(key)

    # patterns whose shifts are exactly this set: take away the larger sets
    groups = []
    for key in sorted(names, key=len, reverse=True):
        bits = sum(1 << p for p in key)
        patterns = pow(k, len(set(names[key])), MOD)
        for other, count, _ in groups:
            if other & bits == bits:
                patterns -= count
        groups.append((bits, patterns % MOD, key))

    last = n - m
    answer = 0
    for bits, patterns, key in groups:
        key = tuple(range(key[0], m, key[0])) if key else key
        # before[i]: rows of i jars after which the pattern can stand without having appeared
        before = [0] * (last + 1)
        carried = 0  # before[i-1] and the terms of its shifts
        for i in range(last + 1):
            back = 0
            for p in key:
                if p > i:
                    break
                back += before[i - p]
            value = k * carried - back
            if i == 0:
                value += 1
            if i >= m:
                value -= before[i - m]
            before[i] = value % MOD
            carried = (before[i] + back) % MOD
        once = sum(map(mul, before, reversed(before))) % MOD
        answer += patterns * once  # viz: group
    return answer % MOD


def main():
    n, m, k = map(int, sys.stdin.read().split())
    print(rare_windows(n, m, k))


main()
