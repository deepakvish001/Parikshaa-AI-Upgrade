import sys
from itertools import accumulate


def closest_gaps(m, years, events):
    # events holds (type, a, b); b is 0 for types 1 and 2. Return the answers of type 3.
    size = 224
    have = [0] * (m + 1)
    gap = bytearray([1]) * (m + 1)
    gap[0] = 0
    for y in years:
        have[y] += 1
        gap[y] = 0
    block = [sum(gap[i:i + size]) for i in range(0, m + 1, size)]
    out = []
    for t, x, k in events:
        if t == 1:
            if have[x] == 0:
                gap[x] = 0
                block[x // size] -= 1
            have[x] += 1  # viz: add
        elif t == 2:
            have[x] -= 1  # viz: take
            if have[x] == 0:
                gap[x] = 1
                block[x // size] += 1
        else:
            before = list(accumulate(block, initial=0))

            def upto(i):
                j = i // size
                return before[j] + gap.count(1, j * size, i + 1)

            found = -1
            if before[-1] >= k:
                low, high = 0, m
                while low < high:
                    mid = (low + high) // 2
                    if upto(min(m, x + mid)) - upto(max(0, x - mid - 1)) >= k:
                        high = mid
                    else:
                        low = mid + 1
                d = low
                inside = upto(min(m, x + d - 1)) - upto(max(0, x - d)) if d else 0
                if x - d >= 1 and gap[x - d] and k == inside + 1:
                    found = x - d
                else:
                    found = x + d
            out.append(found)  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    m, n, q = next(data), next(data), next(data)
    years = [next(data) for _ in range(n)]
    events = []
    for _ in range(q):
        t, a = next(data), next(data)
        events.append((t, a, next(data) if t == 3 else 0))
    print(*closest_gaps(m, years, events), sep="\n")


main()
