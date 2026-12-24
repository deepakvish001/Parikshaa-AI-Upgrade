import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    day, n = data[0], data[1]
    shifts = sorted((data[2 + 2 * i], data[3 + 2 * i], i + 1) for i in range(n))
    best_gap, best_doctor = -1, 0
    for away in range(1, n + 1):
        covered, gap = 0, 0
        for s, e, doctor in shifts:
            if doctor == away:
                continue
            if s - covered > gap:
                gap = s - covered
            if e > covered:
                covered = e
        gap = max(gap, day - covered)
        if gap > best_gap or (gap == best_gap and away < best_doctor):
            best_gap, best_doctor = gap, away
    print(best_gap, best_doctor)


main()
