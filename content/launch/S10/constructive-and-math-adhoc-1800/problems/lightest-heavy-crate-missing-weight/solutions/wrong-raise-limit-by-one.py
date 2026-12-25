import sys


def pack_crates(n, k, total):
    # Return (heaviest, list of n weights), or None.
    rest = total - k * (k - 1) // 2
    free = n - k
    if rest < 0 or (free == 0 and rest > 0):
        return None
    if k > 0 and rest <= free * (k - 1):
        heavy, low, top, cap = 0, 0, k - 1, k - 1
    elif k == 0:
        if rest < n:
            return None
        heavy, low, top, cap = free, 1, (rest + n - 1) // n, 0
    else:
        heavy = min(free, rest // (k + 1))
        if heavy == 0:
            return None
        low, cap = k + 1, k - 1
        over = rest - free * (k - 1)
        top = k + 1
        while free * (k - 1) + heavy * (top - k + 1) < rest:
            top += 1
    left = rest - heavy * low
    extra = []
    for i in range(free):
        base, roof = (low, top) if i < heavy else (0, cap)
        add = min(left, roof - base)
        left -= add
        extra.append(base + add)  # viz: fill
    return top, list(range(k)) + extra


def main():
    n, k, total = map(int, sys.stdin.read().split())
    res = pack_crates(n, k, total)
    if res is None:
        print(-1)
    else:
        print(res[0])
        print(*res[1])


main()
