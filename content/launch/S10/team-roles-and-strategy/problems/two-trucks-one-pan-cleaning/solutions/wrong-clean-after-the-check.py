import sys


def clean_finish(s, a, b):
    # a, b: lists of (minutes, cut-off) for the two trucks. Return the earliest finish, or -1.
    never = 10**9
    n = len(a)
    m = len(b)
    onion = [never] * (m + 1)  # best minute when the last lot is onion
    potato = [never] * (m + 1)  # best minute when the last lot is potato
    for i in range(n + 1):
        for j in range(m + 1):
            first = never
            second = never
            if i == 0 and j == 0:
                first = 0
                second = 0
            if i > 0:
                need, cut = a[i - 1]
                first = potato[j] + s
                extra = s
                if onion[j] < first:
                    first = onion[j]
                    extra = 0
                first += need
                if first - extra > cut:
                    first = never
            if j > 0:
                need, cut = b[j - 1]
                second = onion[j - 1] + s
                if potato[j - 1] < second:
                    second = potato[j - 1]
                second += need
                if second > cut:
                    second = never
            onion[j] = first
            potato[j] = second  # viz: cell
    best = min(onion[m], potato[m])
    if best >= never:
        return -1
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    da = data[3:3 + n]
    ca = data[3 + n:3 + 2 * n]
    db = data[3 + 2 * n:3 + 2 * n + m]
    cb = data[3 + 2 * n + m:]
    print(clean_finish(s, list(zip(da, ca)), list(zip(db, cb))))


main()
