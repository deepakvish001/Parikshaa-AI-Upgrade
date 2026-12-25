import sys
import datetime


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        k = int(data[pos])
        pos += 1
        good = []
        bad = 0
        for word in data[pos:pos + k]:
            parts = word.split("/")
            ok = len(parts) == 3 and all(p.isdigit() for p in parts)
            ok = ok and len(parts[0]) <= 2 and len(parts[1]) <= 2 and len(parts[2]) == 4
            if ok:
                try:
                    good.append(datetime.date(int(parts[2]), int(parts[1]), int(parts[0])))
                except ValueError:
                    ok = False
            if not ok:
                bad += 1
        pos += k
        good.sort()
        print(bad, " ".join(d.isoformat() for d in good) if good else "NONE")


main()
