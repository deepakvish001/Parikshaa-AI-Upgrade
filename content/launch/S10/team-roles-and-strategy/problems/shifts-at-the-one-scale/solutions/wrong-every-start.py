import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, h = data[:3]
    t = [data[3 + p * n:3 + (p + 1) * n] for p in range(3)]
    big = 10**15
    end = [[big] * 3 for _ in range(n + 1)]
    for i in range(1, n + 1):
        for p in range(3):
            block = 0
            for start in range(i, 0, -1):
                block += t[p][start - 1]
                if i - start + 1 < k:
                    continue
                if start == 1:
                    value = block
                else:
                    value = block + h + min(end[start - 1][q] for q in range(3) if q != p)
                end[i][p] = min(end[i][p], value)
    best = min(end[n])
    print(best if best < big else -1)


main()
