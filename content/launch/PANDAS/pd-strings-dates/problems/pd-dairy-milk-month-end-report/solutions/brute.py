import sys
import datetime


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        total = {}
        last = {}
        for _ in range(k):
            y, m, d = [int(x) for x in data[pos].split("-")]
            litres = int(data[pos + 1])
            pos += 2
            total[(y, m)] = total.get((y, m), 0) + litres
            last[(y, m)] = max(last.get((y, m), 0), d)
        if not total:
            print(0)
            continue
        y, m = min(total)
        rows = []
        while (y, m) <= max(total):
            after = (y + 1, 1) if m == 12 else (y, m + 1)
            end = datetime.date(after[0], after[1], 1) - datetime.timedelta(days=1)
            gap = end.day - last[(y, m)] if (y, m) in last else "NaN"
            rows.append(f"{end.isoformat()} {total.get((y, m), 0)} {gap}")
            y, m = after
        print(len(rows))
        print("\n".join(rows))


main()
