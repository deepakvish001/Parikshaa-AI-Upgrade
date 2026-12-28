import sys


def keep_first(rows):
    kept = []
    for row in rows:
        seen = False
        for old in kept:
            if all(a == b for a, b in zip(row, old)):
                seen = True
                break
        if not seen:
            kept.append(row)
    return kept


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(n):
            rows.append([int(w) for w in data[at:at + c]])
            at += c
        kept = keep_first(rows)
        print(len(kept))
        for row in kept:
            print(" ".join(map(str, row)))


main()
