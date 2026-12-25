import sys


def main():
    data = sys.stdin.read().split()
    n, m, change, first, step, limit = [int(x) for x in data[:6]]
    a, b = data[6], data[7]
    inf = 10**9
    pair = [0] + [inf] * m
    lost_a = [inf] * (m + 1)
    lost_b = [inf] + [first + step * j for j in range(1, m + 1)]
    for i in range(1, n + 1):
        pair2 = [inf] * (m + 1)
        lost_a2 = [inf] * (m + 1)
        lost_b2 = [inf] * (m + 1)
        for j in range(m + 1):
            lost_a2[j] = min(min(pair[j], lost_b[j]) + first + step, lost_a[j] + step)
            if j > 0:
                pair2[j] = min(pair[j - 1], lost_a[j - 1], lost_b[j - 1]) + (0 if a[i - 1] == b[j - 1] else change)
                lost_b2[j] = min(min(pair2[j - 1], lost_a2[j - 1]) + first + step, lost_b2[j - 1] + step)
        pair, lost_a, lost_b = pair2, lost_a2, lost_b2
    best = min(pair[m], lost_a[m], lost_b[m])
    print(best if best <= limit else -1)


main()
