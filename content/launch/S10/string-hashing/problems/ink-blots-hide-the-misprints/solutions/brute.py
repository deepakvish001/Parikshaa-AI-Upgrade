import sys


def main():
    data = sys.stdin.read().split()
    n, m, k, w = map(int, data[:4])
    proof, line = data[4], data[5]
    good = []
    for i in range(n - m + 1):
        best = [0] * (m + 1)
        for j in range(1, m + 1):
            if proof[i + j - 1] == line[j - 1]:
                best[j] = best[j - 1]
            else:
                best[j] = 1 + best[max(0, j - w)]
        if best[m] <= k:
            good.append(i + 1)
    print(len(good), good[0] if good else 0)


main()
