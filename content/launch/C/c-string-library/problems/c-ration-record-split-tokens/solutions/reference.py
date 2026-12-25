import sys


def main():
    lines = sys.stdin.read().split("\n")
    for record in lines[1:int(lines[0]) + 1]:
        good = bad = total = best = 0
        top = "-"
        for entry in record.split(";"):
            fields = entry.replace(",", " ").split()
            if len(fields) == 3:
                amount = int(fields[1]) * int(fields[2])
                good += 1
                total += amount
                if amount > best:
                    best, top = amount, fields[0]
            elif fields:
                bad += 1
        print(good, bad, total, top)


main()
