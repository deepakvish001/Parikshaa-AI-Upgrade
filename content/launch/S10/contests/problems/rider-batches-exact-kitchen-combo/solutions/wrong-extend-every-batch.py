import sys


def main():
    data = sys.stdin.read().split()
    n, k, longest, bonus, fee = [int(v) for v in data[:5]]
    c = [int(v) for v in data[5:]]
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        count = {}
        combos = 0
        top = None
        for j in range(i - 1, max(0, i - longest) - 1, -1):
            x = c[j]
            old = count.get(x, 0)
            count[x] = old + 1
            if old + 1 == k:
                combos += 1
            elif old == k:
                combos -= 1
            value = best[j] + bonus * combos - fee
            if top is None or value > top:
                top = value
        best[i] = top
    print(best[n])


main()
