import sys


def add_points(rows):
    totals = {}
    bad = []
    for number, row in enumerate(rows, 1):
        if row.strip() == "":
            continue
        try:
            house, text = row.split("=", 1)
            house = house.strip()
            points = int(text)
            if not house:
                raise ValueError("no house")
        except ValueError:
            bad.append(number)
        else:
            totals[house] = totals.get(house, 0) + points
    return totals, bad


def main():
    data = sys.stdin.read().split("\n")
    totals, bad = add_points(data[1:int(data[0]) + 1])
    for house, total in totals.items():
        print(house, total)
    print("bad", " ".join(map(str, bad)) if bad else "none")


main()
