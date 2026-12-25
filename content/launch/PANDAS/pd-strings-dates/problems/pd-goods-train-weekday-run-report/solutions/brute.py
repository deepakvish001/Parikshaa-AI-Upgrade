import sys
import datetime


def stamp(day, clock):
    y, m, d = [int(x) for x in day.split("-")]
    h, mi = [int(x) for x in clock.split(":")]
    date = datetime.date(y, m, d)
    return date.weekday(), date.toordinal() * 1440 + h * 60 + mi


def main():
    data = sys.stdin.read().split()
    pos = 1
    names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        runs = [0] * 7
        best = [0] * 7
        for _ in range(k):
            wd, start = stamp(data[pos], data[pos + 1])
            _, end = stamp(data[pos + 2], data[pos + 3])
            pos += 4
            runs[wd] += 1
            best[wd] = max(best[wd], end - start)
        parts = [f"{names[i]}={runs[i]}/{best[i]}" for i in range(7) if runs[i]]
        print(" ".join(parts) if parts else "NONE")


main()
