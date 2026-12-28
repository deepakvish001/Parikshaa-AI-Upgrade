import sys


def honest_check(built_ids, sheet_ids, truth, guess):
    n = len(sheet_ids)
    met = right = fresh = fresh_right = 0
    for i in range(n):
        seen = False
        for b in built_ids:
            if b == sheet_ids[i]:
                seen = True
        ok = truth[i] == guess[i]
        if ok:
            right += 1
        if seen:
            met += 1
        else:
            fresh += 1
            if ok:
                fresh_right += 1
    return met / n, right / n, fresh_right / fresh if fresh else -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k, n = data[at], data[at + 1]
        at += 2
        built = data[at:at + k]
        at += k
        rows = [data[at + i * n:at + i * n + n] for i in range(3)]
        at += 3 * n
        print("%.6f %.6f %.6f" % honest_check(built, rows[0], rows[1], rows[2]))


main()
