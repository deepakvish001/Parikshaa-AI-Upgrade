import sys


def smallest_wait(n, m, s, e):
    # visit i is from minute s[i] to e[i]. Return the smallest k.
    visits = sorted(zip(s, e))
    gaps = []
    end = visits[0][1]
    for a, b in visits[1:]:
        if a > end:
            gaps.append(a - end)
        end = max(end, b)  # viz: visit
    gaps.sort(reverse=True)
    return gaps[m - 1] if len(gaps) >= m else 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(smallest_wait(n, m, data[2::2], data[3::2]))


main()
