import sys


def main():
    data = sys.stdin.read().split()
    n, key, sheet = int(data[0]), data[1], data[2]

    def score(rows):
        return sum(0 if m == "." else (3 if r == m else -1) for r, m in zip(key, rows))

    best = score(sheet)
    for p in range(n):
        if sheet[p] != key[p]:
            best = max(best, score(sheet[:p] + sheet[p + 1:] + "."))
            break
    print(best)


main()
