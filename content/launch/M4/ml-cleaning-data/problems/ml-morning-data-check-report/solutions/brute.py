import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, copies, most = (int(x) for x in data[at:at + 4])
        at += 4
        low = [float(x) for x in data[at:at + c]]
        high = [float(x) for x in data[at + c:at + 2 * c]]
        at += 2 * c
        rows = []
        for _ in range(n):
            rows.append([None if x == "nan" else float(x) for x in data[at:at + c]])
            at += c
        rows = rows * copies
        for j in range(c):
            missing, outside, seen = 0, 0, set()
            for row in rows:
                if row[j] is None:
                    missing += 1
                    continue
                seen.add(row[j])
                if not low[j] <= row[j] <= high[j]:
                    outside += 1
            if missing == len(rows):
                verdict = 4
            elif len(seen) == 1:
                verdict = 3
            elif missing * 100 > most * len(rows):
                verdict = 2
            else:
                verdict = 1 if outside else 0
            print(missing, len(seen), outside, verdict)
        earlier, repeated = set(), 0
        for row in rows:
            if tuple(row) in earlier:
                repeated += 1
            earlier.add(tuple(row))
        print(repeated)


main()
