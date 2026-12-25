import sys
import datetime


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        seen = []
        covered = set()
        for _ in range(k):
            day = datetime.date.fromisoformat(data[pos])
            seen.append(day)
            if data[pos + 1] != "-":
                covered.add(day)
            pos += 2
        count = 0
        longest = 0
        start = "NONE"
        run = 0
        if seen:
            day = min(seen)
            while day <= max(seen):
                if day in covered:
                    run = 0
                else:
                    count += 1
                    run += 1
                    if run > longest:
                        longest = run
                        start = (day - datetime.timedelta(days=run - 1)).isoformat()
                day += datetime.timedelta(days=1)
        print(count, longest, start)


main()
