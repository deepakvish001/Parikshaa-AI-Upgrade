import sys


def crates_sold(L, C, a, b):
    n = len(a)
    left = [0] * n
    head = 0
    stored = 0
    sold = 0
    for day in range(n):
        left[day] = a[day]
        stored += a[day]
        want = b[day]
        while want > 0 and head <= day:
            take = min(want, left[head])
            left[head] -= take
            want -= take
            stored -= take
            sold += take
            if left[head] == 0:
                head += 1
        old = day - L + 1  # viz: night
        if old >= head:
            stored -= left[old]
            head = old + 1
        while stored > C:
            cut = min(stored - C, left[head])
            left[head] -= cut
            stored -= cut
            if left[head] == 0:
                head += 1
    return sold


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, L, C = d[:3]
    print(crates_sold(L, C, d[3:3 + n], d[3 + n:]))


main()
