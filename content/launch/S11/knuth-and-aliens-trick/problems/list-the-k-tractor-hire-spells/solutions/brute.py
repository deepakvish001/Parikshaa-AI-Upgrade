import sys


def main():
    data = sys.stdin.read().split()
    n, k, lo, hi = (int(v) for v in data[:4])
    a = [int(v) for v in data[4 : 4 + n]]
    if k * lo > n:
        print(-1)
        return
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + a[i]
    none = -(10**12)
    table = [[0] * (n + 1)]
    picks = [[0] * (n + 1)]
    for c in range(1, k + 1):
        before = table[c - 1]
        row = [none] * (n + 1)
        pick = [0] * (n + 1)
        for i in range(1, n + 1):
            best, chosen = row[i - 1], 0
            for length in range(lo, min(hi, i) + 1):
                value = before[i - length] + prefix[i] - prefix[i - length]
                if value > best:
                    best, chosen = value, length
            row[i] = best
            pick[i] = chosen
        table.append(row)
        picks.append(pick)
    spells = []
    i, c = n, k
    while c > 0:
        length = picks[c][i]
        if length == 0:
            i -= 1
        else:
            spells.append((i - length + 1, i))
            i -= length
            c -= 1
    print(table[k][n])
    for first, last in reversed(spells):
        print(first, last)


main()
